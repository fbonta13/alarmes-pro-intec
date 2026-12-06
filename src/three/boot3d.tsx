import { Component, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Stage from './Stage.tsx';
import { story, emit, subscribe } from './state.ts';
import { prefersReducedMotion, report } from './tier.ts';
import { startPosters } from './posters.ts';
import type { StageData, Tier } from './types.ts';

gsap.registerPlugin(ScrollTrigger);

class Guard extends Component<{ onError: (e: unknown) => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(e: unknown) { this.props.onError(e); }
  render() { return this.state.failed ? null : this.props.children; }
}

function setupScroll(reduced: boolean) {
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
  const mobile = matchMedia('(max-width: 1023px)').matches;
  // The reading line: middle of the text column on desktop, middle of the area under the stage on phones.
  const line = mobile ? '70%' : '55%';
  chapters.forEach((el) => {
    const n = Number(el.dataset.chapter);
    ScrollTrigger.create({
      trigger: el,
      start: `top ${line}`,
      end: `bottom ${line}`,
      onUpdate: (self) => { story.T = n - 1 + Math.min(self.progress, 0.999); story.chapter = n; emit(); },
    });
  });
  if (reduced) return null;
  const lenis = new Lenis({ lerp: 0.14, anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

function nightfall(reduced: boolean) {
  let seen = false;
  try { seen = localStorage.getItem('pi-nightfall') === '1'; } catch { /* storage blocked */ }
  if (reduced || seen || scrollY > 40) { story.intro = 1; return; }
  story.intro = 0;
  gsap.to(story, { intro: 1, duration: 2.5, delay: 0.4, ease: 'power1.inOut', onUpdate: emit });
  try { localStorage.setItem('pi-nightfall', '1'); } catch { /* ignore */ }
}

/** Mirrors the page controls (src/scripts/homeControls.ts) into the scene. */
function listenControls(stage: HTMLElement) {
  type C = { power: boolean; brand: string | null; brandName: string | null; lens: number; nightColour: boolean };
  const apply = (c: C, animate: boolean) => {
    const brandChanged = c.brand !== story.brand;
    story.power = c.power;
    story.lens = c.lens;
    story.nightColour = c.nightColour;
    story.brand = c.brand;
    story.brandName = c.brandName;
    if (brandChanged && c.brand) {
      gsap.killTweensOf(story, 'seat');
      if (!animate || story.reduced) story.seat = 1;
      else { story.seat = 0; gsap.to(story, { seat: 1, duration: 1.2, ease: 'power2.inOut', onUpdate: emit }); }
    }
    emit();
  };
  const initial = (window as unknown as { __stageControls?: C }).__stageControls;
  if (initial) apply(initial, false);
  window.addEventListener('stage:set', (e) => apply((e as CustomEvent<C>).detail, true));
  // B&W night vision tints the scene only while chapter 5 is on screen.
  subscribe(() => stage.classList.toggle('is-bw', !story.nightColour && story.T >= 3.9 && story.T < 5.1));
}

export function boot(stage: HTMLElement, tier: Tier, poster: string | null, forced = false) {
  const data = JSON.parse(document.getElementById('stage-data')!.textContent!) as StageData;
  story.tier = tier;
  story.reduced = prefersReducedMotion();
  const host = document.createElement('div');
  host.className = 'stage-canvas';
  stage.appendChild(host);

  let lenis: Lenis | null = null;
  if (poster) {
    story.T = Number(poster);
    story.intro = 1;
    stage.classList.add('is-poster-render');
  } else {
    lenis = setupScroll(story.reduced);
    nightfall(story.reduced);
    listenControls(stage);
  }

  const root = createRoot(host);
  const unmount = () => {
    root.unmount();
    host.remove();
    lenis?.destroy();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
  const fallback = (why: string) => {
    report('low', why);
    story.tier = 'low';
    queueMicrotask(() => { unmount(); stage.classList.remove('is-ready'); startPosters(stage); });
  };
  host.addEventListener('webglcontextlost', () => fallback('WebGL context lost'), true);
  root.render(
    <Guard onError={(e) => fallback(`3D error: ${(e as Error)?.message ?? e}`)}>
    <Stage
      data={data}
      tier={tier}
      labelRoot={stage}
      probe={!poster && !forced}
      onReady={() => {
        stage.classList.add('is-ready');
        if (poster) setTimeout(() => { (window as unknown as { __stageReady: boolean }).__stageReady = true; }, 900);
      }}
      onProbe={(t, fps) => report(t, `probe ${Math.round(fps)} fps at ${t}`)}
      onDemote={(t, fps) => {
        story.tier = t;
        report(t, `demoted after ${Math.round(fps)} fps`);
        if (t === 'low') { unmount(); stage.classList.remove('is-ready'); startPosters(stage); }
      }}
      onShot={() => {
        if (story.reduced) host.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      }}
    />
    </Guard>,
  );
  addEventListener('pagehide', unmount, { once: true });
}
