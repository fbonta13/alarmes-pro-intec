// Tiny mutable store shared by the scroll driver, the scene and the label overlay.
import type { Tier } from './types.ts';

type Listener = () => void;

export const story = {
  T: 0,
  chapter: 1,
  intro: 1, // 0 -> 1 during the first-visit nightfall; 1 = final state
  reduced: false,
  tier: 'high' as Tier,
  power: true, // « Panne de courant » toggle (chapter 3)
  brand: null as string | null, // panel brand picked in chapter 4
  brandName: null as string | null,
  seat: 0, // 0..1 communicator slotting in after a brand is picked
  lens: 105, // lens slider (chapter 5)
  nightColour: true, // night vision colour vs B&W (chapter 5)
};

const listeners = new Set<Listener>();
export function subscribe(fn: Listener) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export function emit() {
  listeners.forEach((fn) => fn());
}
