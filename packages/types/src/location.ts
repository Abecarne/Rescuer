export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Location {
  coordinates: Coordinates;
  address?: string;
  city?: string;
  region?: string;
  country?: string;
}

export interface LocationInput {
  coordinates: Coordinates;
  address?: string;
}

export interface BoundingBox {
  northEast: Coordinates;
  southWest: Coordinates;
}
