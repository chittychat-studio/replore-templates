/*
  stair-geom.js: the geometry of the impossible staircase, shared by the three.js plate (stair-scene.js) and the
  flat drawing in the process section (home.js). Plain numbers, no three.js.

  Four flights climb round an open square: 7 steps along +x, 10 along +z, 4 back along -x, 2 back along -z.
  The open end (GAP_X, GAP_Z) plus the total rise is one straight line; the camera looks exactly along it, so
  from that angle the top of the last flight lands on the first step and the stair closes.
  Original work for the Cardzo template gallery. MIT licence.
*/
export const FLIGHT_STEPS = [7, 10, 4, 2];
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
export const N = FLIGHT_STEPS.reduce((a, b) => a + b, 0);                       // 23 steps
export const GAP_X = FLIGHT_STEPS[0] - FLIGHT_STEPS[2];
export const GAP_Z = FLIGHT_STEPS[1] - FLIGHT_STEPS[3];
export const AZ = Math.atan2(GAP_X, GAP_Z);                                      // about 20.6 degrees
export const EL = (40 * Math.PI) / 180;                                          // camera elevation
export const RISE = (Math.hypot(GAP_X, GAP_Z) * Math.tan(EL)) / N;               // about 0.31 of a tread

/** Tread centres (top face) as {x, y, z, flight}. */
export function steps() {
  const out = [];
  let x = 0, z = 0, i = 0;
  FLIGHT_STEPS.forEach((n, f) => {
    for (let k = 0; k < n; k++) {
      out.push({ x, y: i * RISE, z, flight: f, index: i });
      x += DIRS[f][0]; z += DIRS[f][1]; i++;
    }
  });
  return out;
}

/** Orthographic projection for a camera at azimuth az (from +z toward +x) and elevation el. */
export function projector(az = AZ, el = EL) {
  const r = [Math.cos(az), 0, -Math.sin(az)];
  const u = [-Math.sin(el) * Math.sin(az), Math.cos(el), -Math.sin(el) * Math.cos(az)];
  const f = [Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az)];
  return (x, y, z) => ({ x: x * r[0] + y * r[1] + z * r[2], y: x * u[0] + y * u[1] + z * u[2], d: x * f[0] + y * f[1] + z * f[2] });
}
