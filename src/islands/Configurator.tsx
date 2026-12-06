import { useEffect, useMemo, useState } from 'react';
import type { DesignStrings } from '../../content/types.ts';
import QuoteForm, { type QuoteFormProps } from './QuoteForm.tsx';

type Property = 'house' | 'condo' | 'business';
const CONCERNS = ['intrusion', 'fire_co', 'water', 'cameras', 'smarthome', 'access', 'fire_ulc'] as const;
const BUSINESS_ONLY = new Set(['access', 'fire_ulc']);

/** Suggested devices: generic installer practice, to be confirmed at the free assessment. */
export function suggest(property: Property | '', concerns: string[], panel: string): string[] {
  const out: string[] = [];
  const has = (c: string) => concerns.includes(c);
  if (panel && panel !== 'none' && panel !== 'unknown') out.push('communicator');
  else if (panel === 'unknown') out.push('communicator', 'panel');
  else if (concerns.length) out.push('panel');
  if (has('intrusion')) out.push('doorContacts', 'motion', 'glass');
  if (has('fire_co')) out.push('smoke', 'co');
  if (has('water')) out.push('flood', 'valve', 'temp');
  if (has('cameras')) out.push('cameraEntry', ...(property === 'condo' ? [] : ['cameraYard']));
  if (has('smarthome')) out.push('thermostat', 'doorbell', ...(property === 'house' ? ['garage'] : []));
  if (property === 'business' && has('access')) out.push('reader');
  if (property === 'business' && has('fire_ulc')) out.push('firePanel');
  return [...new Set(out)];
}

function primaryService(panel: string, concerns: string[], property: string): string {
  if (panel && panel !== 'none' && panel !== 'unknown') return 'upgrade';
  if (property === 'business' && concerns.length === 1 && concerns[0] === 'access') return 'access';
  if (property === 'business' && concerns.length === 1 && concerns[0] === 'fire_ulc') return 'fire';
  if (concerns.length === 1 && concerns[0] === 'cameras') return 'cameras';
  if (concerns.length === 1 && concerns[0] === 'smarthome') return 'smarthome';
  return 'alarm';
}

interface Props {
  d: DesignStrings;
  brands: { id: string; name: string }[];
  form: Omit<QuoteFormProps, 'variant' | 'config' | 'presetService' | 'submitLabel'>;
  quoteTitle: string;
}

export default function Configurator({ d, brands, form, quoteTitle }: Props) {
  const [property, setProperty] = useState<Property | ''>('');
  const [concerns, setConcerns] = useState<string[]>([]);
  const [panel, setPanel] = useState('');

  const active = concerns.filter((c) => property === 'business' || !BUSINESS_ONLY.has(c));
  const devices = useMemo(() => suggest(property, active, panel), [property, active.join(','), panel]);
  const config = { property_type: property || null, concerns: active, existing_panel: panel || null, devices };

  // Tell the 3D stage (if loaded) what to place.
  useEffect(() => {
    const names = Object.fromEntries(devices.map((k) => [k, d.devices[k]?.name ?? k]));
    const detail = { property, devices, names };
    (window as unknown as { __cfg?: typeof detail }).__cfg = detail;
    window.dispatchEvent(new CustomEvent('cfg:change', { detail }));
  }, [property, devices.join(',')]);

  return (
    <div className="configurator stack-lg">
      <fieldset className="field">
        <legend className="t-h3">{d.steps.property}</legend>
        <div className="choices">
          {(['house', 'condo', 'business'] as const).map((k) => (
            <label className="choice" key={k}>
              <input type="radio" name="cfg-property" value={k} checked={property === k} onChange={() => setProperty(k)} />
              {d.propertyTypes[k]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend className="t-h3">{d.steps.concerns}</legend>
        <div className="choices">
          {CONCERNS.map((k) => {
            const disabled = BUSINESS_ONLY.has(k) && property !== 'business';
            return (
              <label className="choice" key={k} style={disabled ? { opacity: 0.55 } : undefined}>
                <input
                  type="checkbox" name="cfg-concerns" value={k} disabled={disabled}
                  checked={concerns.includes(k) && !disabled}
                  aria-describedby={BUSINESS_ONLY.has(k) ? 'cfg-business-only' : undefined}
                  onChange={(e) => setConcerns((cur) => (e.target.checked ? [...cur, k] : cur.filter((x) => x !== k)))}
                />
                {d.concerns[k]}
              </label>
            );
          })}
        </div>
        <p className="hint" id="cfg-business-only">{d.concernsBusinessOnly} ({d.concerns.access}, {d.concerns.fire_ulc})</p>
      </fieldset>

      <fieldset className="field">
        <legend className="t-h3">{d.steps.panel}</legend>
        <p className="hint">{d.panelQuestion}</p>
        <div className="choices">
          {[...brands, { id: 'unknown', name: d.panelUnknown }, { id: 'none', name: d.panelNone }].map((b) => (
            <label className="choice" key={b.id}>
              <input type="radio" name="cfg-panel" value={b.id} checked={panel === b.id} onChange={() => setPanel(b.id)} />
              {b.name}
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby="cfg-result" aria-live="polite">
        <h2 id="cfg-result" className="t-h3">{d.steps.result}</h2>
        {devices.length === 0 ? (
          <p className="soft" style={{ marginTop: 12 }}>{d.resultEmpty}</p>
        ) : (
          <>
            <ul className="label-list" style={{ marginTop: 16 }}>
              {devices.map((k) => (
                <li key={k}><span className="name">{d.devices[k]?.name}</span><span className="where">{d.devices[k]?.where}</span></li>
              ))}
            </ul>
            <p className="t-small soft" style={{ marginTop: 12 }}>{d.resultNote}</p>
          </>
        )}
      </section>

      <section aria-labelledby="cfg-quote" className="stack">
        <h2 id="cfg-quote" className="t-h3">{quoteTitle}</h2>
        <QuoteForm
          {...form}
          variant="short"
          config={config}
          presetService={primaryService(panel, active, property)}
          presetBrand={panel}
          presetProperty={property}
          presetNeeds={active}
          submitLabel={d.send}
        />
      </section>
    </div>
  );
}
