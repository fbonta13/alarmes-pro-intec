// Where each device sits (true install spots, left half of the house so the
// section cut reveals them) and where its DOM label points. Order matches the
// lists in the page text.
import type { Vec3 } from '../types.ts';

export const SENSORS: { kind: string; at: Vec3; rot?: Vec3 }[] = [
  { kind: 'motion', at: [-3.55, 2.75, 0.75] },        // ground floor, corner by the hallway
  { kind: 'glass', at: [-3.62, 2.45, 3.9] },          // side wall near the front windows
  { kind: 'contact', at: [-0.62, 2.25, 5.52] },       // front door frame (outside, visible)
  { kind: 'smoke', at: [-1.8, 6.0, 3.0] },            // 2nd-floor ceiling near bedrooms
  { kind: 'co', at: [-3.62, 4.4, -1.6] },             // 2nd floor, by the bedroom
  { kind: 'gas', at: [-2.9, 0.55, -5.25] },           // ground floor kitchen, back wall
  { kind: 'water', at: [-1.2, 0.03, -4.6] },          // floor near the water heater
  { kind: 'temp', at: [-0.3, 0.45, -5.25] },          // back wall, cold corner
];

export const CH3: Vec3[] = [[-1, 10.4, 0], [17, 14.6, -12], [27, 3.8, 2], [10, 2.6, 9]];
export const MAST: Vec3 = [17, 0, -12];
export const STATION: Vec3 = [27, 0, 2];
export const PHONE: Vec3 = [10, 0, 9];

export const CABINET: Vec3 = [-0.35, 1.35, 1.16];
export const CH4: Vec3[] = [[-0.35, 1.72, 1.2], [-0.05, 1.08, 1.3]];

export const CAMERA_AT: Vec3 = [-3.45, 2.85, -5.78];
export const CH5: Vec3[] = [[-3.45, 3.05, -5.8], [-3.0, 0.4, -10.5]];

export const SMART: { kind: string; at: Vec3 }[] = [
  { kind: 'touch', at: [-1.2, 1.45, 1.13] },
  { kind: 'thermostat', at: [-3.1, 1.5, 1.13] },
  { kind: 'lights', at: [-2.0, 2.7, 3.2] },
  { kind: 'garage', at: [2.2, 1.4, -8.5] },
  { kind: 'doorbell', at: [-0.42, 1.3, 5.53] },
  { kind: 'flood', at: [-1.2, 0.03, -4.6] },
];

export const READER: Vec3 = [0.42, 1.25, 5.53];
export const FIRE_PANEL: Vec3 = [-1.6, 1.5, 1.16];
export const CH7: Vec3[] = [[0.42, 1.45, 5.6], [-1.6, 1.85, 1.2]];
