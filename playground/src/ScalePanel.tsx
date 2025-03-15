import { useMemo, useState } from "react";
import {
  buildScale,
  TAILWIND_TYPOGRAPHY,
  buildModularScale,
  SCALE_RATIOS,
  type ScaleRatio,
} from "css-clamp-gen";

type PresetKey = "tailwind" | "modular";

export interface ScalePanelProps {
  minViewport: number;
  maxViewport: number;
  onScaleChange: (scale: Record<string, string>) => void;
}

export function ScalePanel({
  minViewport,
  maxViewport,
  onScaleChange,
}: ScalePanelProps) {
  const [preset, setPreset] = useState<PresetKey>("tailwind");
  const [ratio, setRatio] = useState<ScaleRatio>("minor-third");
  const [base, setBase] = useState(1);
  const [steps, setSteps] = useState(8);
  const [belowBase, setBelowBase] = useState(2);

  const scale = useMemo(() => {
    if (preset === "tailwind") {
      return buildScale({
        steps: TAILWIND_TYPOGRAPHY,
        minViewport,
        maxViewport,
      });
    }

    const modularSteps = buildModularScale({
      base,
      ratio,
      steps,
      belowBase,
    });
    return buildScale({ steps: modularSteps, minViewport, maxViewport });
  }, [preset, ratio, base, steps, belowBase, minViewport, maxViewport]);

  // Side-effect: report scale upward whenever it changes.
  useMemo(() => onScaleChange(scale), [scale, onScaleChange]);

  return (
    <section className="panel">
      <h2>Scale</h2>
      <div className="grid">
        <label>
          Preset
          <select
            value={preset}
            onChange={(e) => setPreset(e.target.value as PresetKey)}
          >
            <option value="tailwind">Tailwind (xs..9xl)</option>
            <option value="modular">Modular scale</option>
          </select>
        </label>

        {preset === "modular" && (
          <>
            <label>
              Ratio
              <select
                value={ratio}
                onChange={(e) => setRatio(e.target.value as ScaleRatio)}
              >
                {Object.keys(SCALE_RATIOS).map((r) => (
                  <option key={r} value={r}>
                    {r} ({SCALE_RATIOS[r as ScaleRatio]})
                  </option>
                ))}
              </select>
            </label>
            <label>
              Base (rem)
              <input
                type="number"
                step="0.0625"
                value={base}
                onChange={(e) => setBase(parseFloat(e.target.value))}
              />
            </label>
            <label>
              Steps above
              <input
                type="number"
                value={steps}
                onChange={(e) => setSteps(parseInt(e.target.value))}
              />
            </label>
            <label>
              Steps below
              <input
                type="number"
                value={belowBase}
                onChange={(e) => setBelowBase(parseInt(e.target.value))}
              />
            </label>
          </>
        )}
      </div>
    </section>
  );
}
