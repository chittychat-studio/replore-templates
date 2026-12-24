/*
  orbit-math.js: real circular-orbit numbers for the picker and the ground track.
  Two-body Kepler orbit around a spherical Earth (no drag, no J2 drift except the sun-synchronous tilt,
  which comes from J2). Good to a fraction of a percent for the readouts shown.
  Original work for Cardzo. MIT licence.
*/
export const EARTH_R_KM = 6371;
export const MU = 398600.4418;          // km^3 / s^2
export const SIDEREAL_DAY = 86164.1;    // s

export const period = (altKm) => { const a = EARTH_R_KM + altKm; return 2 * Math.PI * Math.sqrt(a * a * a / MU); };
export const speed = (altKm) => Math.sqrt(MU / (EARTH_R_KM + altKm));          // km/s
export const perDay = (altKm) => 86400 / period(altKm);
/** Inclination (deg) that keeps a circular orbit sun-synchronous at this height: cos i = -(a / 12352 km)^3.5 */
export const ssoInclination = (altKm) => {
  const a = EARTH_R_KM + altKm;
  return Math.acos(-Math.pow(a / 12352, 3.5)) * 180 / Math.PI;
};

/**
 * Ground track: list of [lon, lat] in degrees for `orbits` laps, starting over lon0 at the equator going north.
 * Accounts for the Earth turning underneath.
 */
export function groundTrack(altKm, incDeg, orbits = 3, lon0 = -40, steps = 360) {
  const T = period(altKm), i = incDeg * Math.PI / 180, we = 2 * Math.PI / SIDEREAL_DAY;
  const out = [];
  const n = Math.round(steps * orbits);
  for (let k = 0; k <= n; k++) {
    const t = (k / steps) * T;
    const u = 2 * Math.PI * t / T;
    const lat = Math.asin(Math.sin(i) * Math.sin(u));
    let lon = Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) - we * t + lon0 * Math.PI / 180;
    lon = ((lon * 180 / Math.PI + 540) % 360) - 180;
    out.push([lon, lat * 180 / Math.PI]);
  }
  return out;
}

export const fmt = (n, d = 0) => n.toLocaleString("en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
