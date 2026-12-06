// Configurator: where each suggested device appears ("roughly where", confirmed at the
// free assessment). Interior positions are floor-relative; a condo is shown on the 2nd floor.
import type { Vec3 } from '../types.ts';

export interface Spot { kind: string; at: Vec3; interior: boolean }

export const CONFIG_SPOTS: Record<string, Spot[]> = {
  communicator: [{ kind: 'communicator', at: [-0.35, 1.35, 1.16], interior: true }],
  panel: [{ kind: 'panel', at: [-1.2, 1.45, 1.13], interior: true }],
  doorContacts: [{ kind: 'contact', at: [-0.62, 2.25, 5.52], interior: false }, { kind: 'contact', at: [1.72, 2.1, -5.33], interior: false }],
  motion: [{ kind: 'motion', at: [-3.5, 2.55, 0.75], interior: true }, { kind: 'motion', at: [3.5, 2.55, -0.6], interior: true }],
  glass: [{ kind: 'glass', at: [-3.62, 2.2, 3.9], interior: true }],
  smoke: [{ kind: 'smoke', at: [-1.8, 2.75, 3.0], interior: true }, { kind: 'smoke', at: [1.8, 2.75, -2.6], interior: true }],
  co: [{ kind: 'co', at: [-3.62, 1.5, -1.6], interior: true }],
  flood: [{ kind: 'flood', at: [-1.2, 0.03, -4.6], interior: true }],
  valve: [{ kind: 'valve', at: [-0.7, 0.35, -5.15], interior: true }],
  temp: [{ kind: 'temp', at: [0.2, 0.45, -5.25], interior: true }],
  cameraEntry: [{ kind: 'camera', at: [-1.0, 2.75, 5.62], interior: false }],
  cameraYard: [{ kind: 'camera', at: [-3.45, 2.85, -5.78], interior: false }],
  thermostat: [{ kind: 'thermostat', at: [-3.1, 1.5, 1.13], interior: true }],
  doorbell: [{ kind: 'doorbell', at: [-0.42, 1.3, 5.53], interior: false }],
  garage: [{ kind: 'garage', at: [2.2, 1.4, -8.5], interior: false }],
  reader: [{ kind: 'reader', at: [0.42, 1.25, 5.53], interior: false }, { kind: 'reader', at: [1.2, 1.25, 1.13], interior: true }],
  firePanel: [{ kind: 'firePanel', at: [-1.6, 1.5, 1.16], interior: true }],
};

export type Property = 'house' | 'condo' | 'business' | '';
