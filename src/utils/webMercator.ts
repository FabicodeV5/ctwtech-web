export const TILE_SIZE = 256;
const CARTO_SUBDOMAINS = ['a', 'b', 'c', 'd'] as const;

export type MapTheme = 'dark' | 'street';

export interface WorldPoint {
  x: number;
  y: number;
}

export interface TileDescriptor {
  key: string;
  x: number;
  y: number;
  z: number;
  left: number;
  top: number;
  url: string;
}

export function latLngToWorldPx(lat: number, lng: number, zoom: number): WorldPoint {
  const scale = TILE_SIZE * 2 ** zoom;
  const clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
  const sinLat = Math.sin((clampedLat * Math.PI) / 180);
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

export function buildCartoTileUrl(z: number, x: number, y: number, theme: MapTheme): string {
  const worldTiles = 2 ** z;
  const wrappedX = ((x % worldTiles) + worldTiles) % worldTiles;
  const sub = CARTO_SUBDOMAINS[Math.abs(wrappedX + y) % CARTO_SUBDOMAINS.length];
  const stylePath = theme === 'dark' ? 'dark_all' : 'rastertiles/voyager';
  return `https://${sub}.basemaps.cartocdn.com/${stylePath}/${z}/${wrappedX}/${y}@2x.png`;
}

export function getVisibleTiles(
  centerLat: number,
  centerLng: number,
  zoom: number,
  theme: MapTheme,
  radius = 2
): TileDescriptor[] {
  const centerPx = latLngToWorldPx(centerLat, centerLng, zoom);
  const centerTileX = Math.floor(centerPx.x / TILE_SIZE);
  const centerTileY = Math.floor(centerPx.y / TILE_SIZE);
  const maxTile = 2 ** zoom - 1;
  const tiles: TileDescriptor[] = [];

  for (let dy = -radius; dy <= radius; dy += 1) {
    const ty = centerTileY + dy;
    if (ty < 0 || ty > maxTile) continue;
    for (let dx = -radius; dx <= radius; dx += 1) {
      const tx = centerTileX + dx;
      tiles.push({
        key: `${theme}-${zoom}-${tx}-${ty}`,
        x: tx,
        y: ty,
        z: zoom,
        left: Math.round(tx * TILE_SIZE - centerPx.x),
        top: Math.round(ty * TILE_SIZE - centerPx.y),
        url: buildCartoTileUrl(zoom, tx, ty, theme),
      });
    }
  }

  return tiles;
}
