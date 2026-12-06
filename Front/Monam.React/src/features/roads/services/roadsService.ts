
import axios from 'axios';

import type { RoadsGeoJSON } from '../roadsTypes';

const roadsApi = axios.create({
  baseURL: 'http://localhost:6100',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getRoads = async (): Promise<RoadsGeoJSON> => {
  const response = await roadsApi.get<RoadsGeoJSON>(
    '/v1/monam/roads'
  );

  return response.data;
};
