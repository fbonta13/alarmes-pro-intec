// Tiny mutable store shared by the scroll driver, the scene and the label overlay.
import type { Tier } from './types.ts';

type Listener = () => void;

export const story = {
  T: 0,
  chapter: 1,
  intro: 1, // 0 -> 1 during the first-visit nightfall; 1 = final state
  reduced: false,
  tier: 'high' as Tier,
  power: true, // Phase 3: « Panne de courant » toggle
  lens: 105, // Phase 3: lens slider
  nightColour: true, // Phase 3: night vision colour vs B&W
};

const listeners = new Set<Listener>();
export function subscribe(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export function emit() {
  listeners.forEach((fn) => fn());
}
