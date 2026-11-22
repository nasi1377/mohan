
import { AfterViewInit, Component } from '@angular/core';

import OLMap from 'ol/Map.js';
import View from 'ol/View.js';
import type { Extent } from 'ol/extent';

import TileLayer from 'ol/layer/Tile.js';
import VectorLayer from 'ol/layer/Vector.js';

import OSM from 'ol/source/OSM.js';
import VectorSource from 'ol/source/Vector.js';

import GeoJSON from 'ol/format/GeoJSON.js';

import Style from 'ol/style/Style.js';
import Stroke from 'ol/style/Stroke.js';

import { Road } from './services/road';
@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map implements AfterViewInit {

  private map!: OLMap;

  constructor(private roadService: Road) {}

  ngAfterViewInit(): void {

    // Base map
    const osmLayer = new TileLayer({
      source: new OSM()
    });

    // Road vector source
    const roadSource = new VectorSource();

    // Road vector layer
    const roadLayer = new VectorLayer({
      source: roadSource,
      style: new Style({
        stroke: new Stroke({
          color: '#e53935',
          width: 2
        })
      })
    });

    // Initialize map
    this.map = new OLMap({
      target: 'map',
      layers: [
        osmLayer,
        roadLayer
      ],
      view: new View({
        center: [5720000, 4400000],
        zoom: 5
      })
    });

    // Load roads from Gateway
    this.roadService.getRoads().subscribe({
      next: (data) => {

        const features = new GeoJSON().readFeatures(data, {
          dataProjection: 'EPSG:4326',
          featureProjection: 'EPSG:3857'
        });

        roadSource.addFeatures(features);

        // Zoom to roads
const extent = roadSource.getExtent();

if (extent && !roadSource.isEmpty()) {
  this.map.getView().fit(extent, {
    padding: [50, 50, 50, 50],
    maxZoom: 16,
    duration: 1000
  });
}

        console.log('Roads loaded:', features.length);
      },

      error: (error) => {
        console.error('Error loading roads:', error);
      }
    });
  }
}
