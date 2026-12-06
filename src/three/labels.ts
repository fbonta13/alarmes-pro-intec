// DOM labels pinned to 3D anchors. One overlay, positions written directly in the
// render loop (no React re-renders). Labels are aria-hidden: the same names are
// real text in the chapter column.
import * as THREE from 'three';
import { CH3, CH4, CH5, CH7, SENSORS, SMART } from './scene/anchors.ts';
import { window_ } from './shots.ts';
import { story } from './state.ts';
import type { StageData, Vec3 } from './types.ts';

interface L { el: HTMLDivElement; span: HTMLSpanElement; at: THREE.Vector3; visible: (T: number) => number; text?: () => string }

export function createLabels(root: HTMLElement, data: StageData) {
  const layer = document.createElement('div');
  layer.className = 'stage-labels';
  layer.setAttribute('aria-hidden', 'true');
  root.appendChild(layer);
  const list: L[] = [];
  const add = (text: string | undefined, at: Vec3, visible: (T: number) => number, dynamic?: () => string) => {
    if (!text) return;
    const el = document.createElement('div');
    el.className = 'lbl';
    const card = document.createElement('span');
    card.textContent = text;
    el.appendChild(card);
    layer.appendChild(el);
    list.push({ el, span: card, at: new THREE.Vector3(...at), visible, text: dynamic });
  };
  SENSORS.forEach((s, i) => add(data.ch2[i], s.at, (T) => window_(T, 1.35 + i * 0.075, 1.35 + i * 0.075 + 0.13, 0.03)));
  CH3.forEach((p, i) => add(data.ch3[i], p, (T) => window_(T, 2.25, 2.95, 0.06)));
  CH4.forEach((p, i) => add(data.ch4[i], p, (T) => window_(T, 3.2 + i * 0.25, 3.95, 0.05)));
  CH5.forEach((p, i) =>
    add(data.ch5[i], p, (T) => window_(T, 4.2, 4.95, 0.05), i === 1 ? () => (data.ch5[1] ?? '').replace('%s', String(story.lens)) : undefined));
  add(data.battery, [-1, 4.2, 5.7], (T) => (story.power ? 0 : window_(T, 2.1, 2.95, 0.05)));
  SMART.forEach((s, i) => add(data.ch6[i], s.at, (T) => window_(T, 5.2 + i * 0.12, 5.2 + i * 0.12 + 0.2, 0.03)));
  CH7.forEach((p, i) => add(data.ch7[i], p, (T) => window_(T, 6.45 + i * 0.1, 7.1, 0.05)));

  const v = new THREE.Vector3();
  return {
    update(camera: THREE.Camera, w: number, h: number, T: number) {
      for (const l of list) {
        const a = l.visible(T);
        if (a < 0.02) { if (l.el.style.opacity !== '0') l.el.style.opacity = '0'; continue; }
        if (l.text) { const txt = l.text(); if (l.span.textContent !== txt) l.span.textContent = txt; }
        v.copy(l.at).project(camera);
        const inView = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
        const x = (v.x * 0.5 + 0.5) * w;
        const y = (-v.y * 0.5 + 0.5) * h;
        l.el.style.opacity = inView ? String(a) : '0';
        l.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        l.el.classList.toggle('flip', x > w * 0.72);
      }
    },
    dispose() { layer.remove(); },
  };
}
