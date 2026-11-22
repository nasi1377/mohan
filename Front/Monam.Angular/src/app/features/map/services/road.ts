
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RoadFeatureCollection {
  type: 'FeatureCollection';
  features: Array<{
    type: 'Feature';
    geometry: {
      type: string;
      coordinates: unknown;
    };
    properties: {
      road_id: number;
      subtype?: number;
      type_mabar?: string;
      persianname?: string;
      name?: string;
      length?: number;
      width?: number;
      one_way?: string;
      direction?: string;
      description?: string;
      region_id?: number;
    };
  }>;
}

@Injectable({
  providedIn: 'root'
})
export class Road {
  private readonly apiUrl =
    'http://localhost:5200/v1/monam/roads';

  constructor(private http: HttpClient) {}

  getRoads(): Observable<RoadFeatureCollection> {
    return this.http.get<RoadFeatureCollection>(this.apiUrl);
  }
}
