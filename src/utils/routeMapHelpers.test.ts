import test from 'node:test';
import assert from 'node:assert/strict';
import {ROUTE_TOTAL_METERS, ROUTE_WAYPOINTS} from '../data/routeMapData';
import {calculateRouteProgressPercent, getWaypointById} from './routeMapHelpers';

test('getWaypointById returns matching waypoint or falls back to first', () => {
  const community = getWaypointById(ROUTE_WAYPOINTS, 'wp-community');
  assert.equal(community?.order, '03');

  const fallback = getWaypointById(ROUTE_WAYPOINTS, 'non-existent');
  assert.equal(fallback?.id, 'wp-start');
});

test('calculateRouteProgressPercent computes bounded percentage along route', () => {
  assert.equal(calculateRouteProgressPercent(ROUTE_WAYPOINTS[0], ROUTE_TOTAL_METERS), 0);
  assert.equal(calculateRouteProgressPercent(ROUTE_WAYPOINTS[2], ROUTE_TOTAL_METERS), 50);
  assert.equal(calculateRouteProgressPercent(ROUTE_WAYPOINTS[4], ROUTE_TOTAL_METERS), 100);
});
