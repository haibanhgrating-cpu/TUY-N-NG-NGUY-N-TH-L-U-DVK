import type {RouteWaypoint} from '../data/routeMapData';

export function getWaypointById(
  waypoints: RouteWaypoint[],
  id: string,
): RouteWaypoint | undefined {
  return waypoints.find((wp) => wp.id === id) || waypoints[0];
}

export function calculateRouteProgressPercent(
  waypoint: RouteWaypoint,
  totalMeters: number,
): number {
  if (totalMeters <= 0) return 0;
  const ratio = (waypoint.distanceMeters / totalMeters) * 100;
  return Math.max(0, Math.min(100, Math.round(ratio)));
}
