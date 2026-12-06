import { createRoot } from 'react-dom/client';
import { Component, type ReactNode } from 'react';
import ConfigStage, { type ConfigState } from './ConfigStage.tsx';
import { prefersReducedMotion, report } from './tier.ts';
import type { Property } from './scene/configAnchors.ts';

class Guard extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function boot(el: HTMLElement) {
  const state = { current: { property: '' as Property, devices: [] as string[], names: {}, reduced: prefersReducedMotion() } } as { current: ConfigState };
  const initial = (window as unknown as { __cfg?: { property: Property; devices: string[]; names: Record<string, string> } }).__cfg;
  if (initial) Object.assign(state.current, initial);
  const listeners = new Set<() => void>();
  const subscribe = (fn: () => void) => { listeners.add(fn); return () => { listeners.delete(fn); }; };
  window.addEventListener('cfg:change', (e) => {
    const d = (e as CustomEvent<{ property: Property; devices: string[]; names: Record<string, string> }>).detail;
    state.current.property = d.property;
    state.current.devices = d.devices;
    state.current.names = d.names;
    listeners.forEach((fn) => fn());
  });
  const host = document.createElement('div');
  host.className = 'stage-canvas';
  el.appendChild(host);
  const root = createRoot(host);
  const fail = () => { report('low', 'configurator 3D error'); queueMicrotask(() => { root.unmount(); host.remove(); el.classList.remove('is-ready'); }); };
  host.addEventListener('webglcontextlost', fail, true);
  root.render(
    <Guard onError={fail}>
      <ConfigStage state={state} subscribe={subscribe} labelRoot={el} onReady={() => el.classList.add('is-ready')} />
    </Guard>,
  );
  addEventListener('pagehide', () => root.unmount(), { once: true });
}
