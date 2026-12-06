
export interface RoadProperties {
  road_id: number;
  subtype: number | null;
  type_mabar: string | null;
  persianname: string | null;
  name: string | null;
  length: number | null;
  width: number | null;
  one_way: string | null;
  direction: string | null;
  description: string | null;
  region_id: number | null;
}

export interface RoadFeature {
  type: 'Feature';

  geometry: {
    type: 'MultiLineString';
    coordinates: number[][][];
  };

  properties: RoadProperties;
}

export interface RoadsGeoJSON {
  type: 'FeatureCollection';
  features: RoadFeature[];
}
