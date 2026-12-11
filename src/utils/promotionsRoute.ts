export const PROMOTIONS_ROUTE_PARAM = 'promotions';

export function getPromotionsRouteHref(): string {
  return '?promotions=1';
}

export function isPromotionsRouteActive(
  search: string = typeof window !== 'undefined' ? window.location.search : ''
): boolean {
  const params = new URLSearchParams(search);
  const val = params.get(PROMOTIONS_ROUTE_PARAM);
  return val === '1' || val === 'true' || params.has(PROMOTIONS_ROUTE_PARAM);
}
