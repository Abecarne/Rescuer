import type { Coordinates, BoundingBox } from '@rescuer/types';

export function calculateDistance(
  coord1: Coordinates,
  coord2: Coordinates
): number {
  const R = 6371;
  const dLat = toRad(coord2.latitude - coord1.latitude);
  const dLon = toRad(coord2.longitude - coord1.longitude);
  const lat1 = toRad(coord1.latitude);
  const lat2 = toRad(coord2.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

export function isWithinBounds(
  coordinates: Coordinates,
  bounds: BoundingBox
): boolean {
  return (
    coordinates.latitude >= bounds.southWest.latitude &&
    coordinates.latitude <= bounds.northEast.latitude &&
    coordinates.longitude >= bounds.southWest.longitude &&
    coordinates.longitude <= bounds.northEast.longitude
  );
}

export function getBoundsCenter(bounds: BoundingBox): Coordinates {
  return {
    latitude: (bounds.northEast.latitude + bounds.southWest.latitude) / 2,
    longitude: (bounds.northEast.longitude + bounds.southWest.longitude) / 2,
  };
}
