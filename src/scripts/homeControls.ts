// Homepage interactive controls (chapters 3, 4, 5). They work without the 3D:
// each control updates its own text. When the 3D stage is running, it listens
// to the same 'stage:set' events and animates the model.
export interface StageControls { power: boolean; brand: string | null; brandName: string | null; lens: number; nightColour: boolean }

const state: StageControls = { power: true, brand: null, brandName: null, lens: 105, nightColour: true };
(window as unknown as { __stageControls: StageControls }).__stageControls = state;
const send = () => window.dispatchEvent(new CustomEvent<StageControls>('stage:set', { detail: { ...state } }));

// Chapter 3: power outage toggle.
const power = document.querySelector<HTMLButtonElement>('[data-power]');
const powerStatus = document.getElementById('power-status');
power?.addEventListener('click', () => {
  const outage = power.getAttribute('aria-pressed') !== 'true';
  power.setAttribute('aria-pressed', String(outage));
  state.power = !outage;
  if (powerStatus) powerStatus.textContent = (outage ? powerStatus.dataset.off : powerStatus.dataset.on) ?? '';
  send();
});

// Chapter 4: panel brand.
const brandStatus = document.querySelector<HTMLElement>('[data-brand-status]');
const brandCta = document.querySelector<HTMLButtonElement>('[data-brand-cta]');
document.querySelectorAll<HTMLInputElement>('[data-brand-radio]').forEach((r) =>
  r.addEventListener('change', () => {
    if (!r.checked) return;
    const known = r.value !== 'unknown';
    state.brand = r.value;
    state.brandName = known ? r.dataset.name ?? r.value : null;
    if (brandStatus) brandStatus.textContent = known ? (brandStatus.dataset.tpl ?? '').replace('%s', state.brandName!) : brandStatus.dataset.unknown ?? '';
    if (brandCta) brandCta.textContent = known ? (brandCta.dataset.tpl ?? '').replace('%s', state.brandName!) : brandCta.dataset.default ?? '';
    send();
  }),
);

// Chapter 5: lens and night vision.
const lens = document.querySelector<HTMLInputElement>('[data-lens]');
const lensText = document.getElementById('lens-text');
if (lens) {
  const stops = JSON.parse(lens.dataset.stops ?? '[]') as { deg: number; text: string; valuetext: string }[];
  const update = () => {
    const s = stops[Number(lens.value)];
    if (!s) return;
    lens.setAttribute('aria-valuetext', s.valuetext);
    if (lensText) lensText.textContent = s.text;
    if (state.lens !== s.deg) { state.lens = s.deg; send(); }
  };
  lens.addEventListener('input', update);
  lens.addEventListener('change', update);
}
const nightStatus = document.querySelector<HTMLElement>('[data-night-status]');
document.querySelectorAll<HTMLInputElement>('[data-night]').forEach((r) =>
  r.addEventListener('change', () => {
    if (!r.checked) return;
    state.nightColour = r.value === 'colour';
    if (nightStatus) nightStatus.textContent = (state.nightColour ? nightStatus.dataset.colour : nightStatus.dataset.bw) ?? '';
    send();
  }),
);
