
import { useEffect, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

import OlMap from 'ol/Map.js';
import View from 'ol/View.js';

import Feature from 'ol/Feature.js';
import Point from 'ol/geom/Point.js';
import type Geometry from 'ol/geom/Geometry.js';

import TileLayer from 'ol/layer/Tile.js';
import VectorLayer from 'ol/layer/Vector.js';

import OSM from 'ol/source/OSM.js';
import VectorSource from 'ol/source/Vector.js';

import GeoJSON from 'ol/format/GeoJSON.js';

import { fromLonLat, toLonLat } from 'ol/proj.js';

import Style from 'ol/style/Style.js';
import Stroke from 'ol/style/Stroke.js';
import CircleStyle from 'ol/style/Circle.js';
import Fill from 'ol/style/Fill.js';

import 'ol/ol.css';

import { getRoads } from '../services/roadsService';

// Props received from RoadsPage
interface MapViewProps {
  searchQuery: string;
  roadsVisible: boolean;
  isAddingPoint: boolean;
  onPointPlaced: (coordinates: [number, number]) => void;
}

function MapView({
  searchQuery,
  roadsVisible,
  isAddingPoint,
  onPointPlaced,
}: MapViewProps) {

  const mapElement = useRef<HTMLDivElement | null>(null);

  const roadSourceRef =
    useRef<VectorSource<Feature<Geometry>> | null>(null);

  const roadLayerRef =
    useRef<VectorLayer<Feature<Geometry>> | null>(null);

  const allRoadFeaturesRef =
    useRef<Feature<Geometry>[]>([]);

  const addingPointRef = useRef(isAddingPoint);
  const onPointPlacedRef = useRef(onPointPlaced);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [roadCount, setRoadCount] = useState(0);
  const [visibleRoadCount, setVisibleRoadCount] = useState(0);
  const [roadsReady, setRoadsReady] = useState(false);

  // Update Add Point mode
  useEffect(() => {
    addingPointRef.current = isAddingPoint;

    if (mapElement.current) {
      mapElement.current.style.cursor =
        isAddingPoint ? 'crosshair' : '';
    }
  }, [isAddingPoint]);

  // Keep the latest callback
  useEffect(() => {
    onPointPlacedRef.current = onPointPlaced;
  }, [onPointPlaced]);

  // Initialize OpenLayers map
  useEffect(() => {
    if (!mapElement.current) return;

    const roadSource = new VectorSource<Feature<Geometry>>();
    roadSourceRef.current = roadSource;

    const pointSource = new VectorSource<Feature<Geometry>>();

    const roadLayer = new VectorLayer({
      source: roadSource,
      style: new Style({
        stroke: new Stroke({
          color: '#2563eb',
          width: 3,
        }),
      }),
    });

    roadLayerRef.current = roadLayer;

    const pointLayer = new VectorLayer({
      source: pointSource,
      style: new Style({
        image: new CircleStyle({
          radius: 8,
          fill: new Fill({ color: '#ef4444' }),
          stroke: new Stroke({
            color: '#ffffff',
            width: 2,
          }),
        }),
      }),
    });

    const map = new OlMap({
      target: mapElement.current,
      layers: [
        new TileLayer({ source: new OSM() }),
        roadLayer,
        pointLayer,
      ],
      view: new View({
        center: fromLonLat([50.82, 31.52]),
        zoom: 13,
      }),
    });

    // Handle map clicks for temporary point placement
    map.on('singleclick', (event) => {
      if (!addingPointRef.current) return;

      pointSource.clear();

      const pointFeature = new Feature({
        geometry: new Point(event.coordinate),
      });

      pointSource.addFeature(pointFeature);

      const [longitude, latitude] = toLonLat(event.coordinate);

      onPointPlacedRef.current([longitude, latitude]);
    });

    let isMounted = true;

    const loadRoads = async () => {
      try {
        setLoading(true);
        setError(null);

        const data = await getRoads();

        if (!isMounted) return;

        const format = new GeoJSON();

        const features = format.readFeatures(data, {
          dataProjection: 'EPSG:4326',
          featureProjection: 'EPSG:3857',
        }) as Feature<Geometry>[];

        allRoadFeaturesRef.current = features;

        roadSource.addFeatures(features);

        setRoadCount(features.length);
        setVisibleRoadCount(features.length);
        setRoadsReady(true);

        if (features.length > 0) {
          const extent = roadSource.getExtent();

          if (extent !== null) {
            map.getView().fit(extent, {
              padding: [50, 50, 50, 50],
              maxZoom: 16,
              duration: 500,
            });
          }
        }
      } catch (err) {
        console.error('Error loading roads:', err);

        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load roads.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRoads();

    return () => {
      isMounted = false;
      map.setTarget(undefined);

      roadSourceRef.current = null;
      roadLayerRef.current = null;
    };
  }, []);

  // Search roads
  useEffect(() => {
    const source = roadSourceRef.current;

    if (!source || !roadsReady) return;

    const query = searchQuery.trim().toLocaleLowerCase();

    const filteredFeatures = allRoadFeaturesRef.current.filter(
      (feature) => {
        if (!query) return true;

        const roadId = String(feature.get('road_id') ?? '');
        const persianName = String(
          feature.get('persianname') ?? ''
        );

        const englishName = String(
          feature.get('name') ?? ''
        );

        return (
          roadId.includes(query) ||
          persianName.toLocaleLowerCase().includes(query) ||
          englishName.toLocaleLowerCase().includes(query)
        );
      }
    );

    source.clear(true);
    source.addFeatures(filteredFeatures);

    setVisibleRoadCount(filteredFeatures.length);
  }, [searchQuery, roadsReady]);

  // Show or hide road layer
  useEffect(() => {
    roadLayerRef.current?.setVisible(roadsVisible);
  }, [roadsVisible]);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: 0,
        overflow: 'hidden',
      }}
    >
      <Box
        ref={mapElement}
        sx={{
          width: '100%',
          height: '100%',
        }}
      />

      {loading && (
        <Paper
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            p: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            zIndex: 10,
          }}
        >
          <CircularProgress size={22} />
          <Typography variant="body2">
            Loading roads...
          </Typography>
        </Paper>
      )}

      {!loading && !error && (
        <Paper
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            p: 1.5,
            zIndex: 10,
          }}
        >
          <Typography variant="body2">
            Showing: {roadsVisible ? visibleRoadCount : 0} / {roadCount} roads
          </Typography>
        </Paper>
      )}

      {isAddingPoint && (
        <Paper
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            p: 2,
            zIndex: 10,
          }}
        >
          <Typography variant="body2">
            Click on the map to place a point
          </Typography>
        </Paper>
      )}

      {error && (
        <Alert
          severity="error"
          sx={{
            position: 'absolute',
            top: 16,
            left: 16,
            right: 16,
            zIndex: 10,
          }}
        >
          Failed to load roads: {error}
        </Alert>
      )}
    </Box>
  );
}

export default MapView;
