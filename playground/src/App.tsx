import { useCallback, useMemo, useState } from "react";
import { generateClamp } from "css-clamp-gen";
import { ScalePanel } from "./ScalePanel";
import { OutputPanel } from "./OutputPanel";

export function App() {
  const [minSize, setMinSize] = useState(1);
  const [maxSize, setMaxSize] = useState(2);
  const [minViewport, setMinViewport] = useState(320);
  const [maxViewport, setMaxViewport] = useState(1280);
  const [scale, setScale] = useState<Record<string, string>>({});

  const value = useMemo(() => {
    try {
      return generateClamp({ minSize, maxSize, minViewport, maxViewport });
    } catch (err) {
      return err instanceof Error ? `Error: ${err.message}` : String(err);
    }
  }, [minSize, maxSize, minViewport, maxViewport]);

  const handleScaleChange = useCallback(
    (next: Record<string, string>) => setScale(next),
    [],
  );

  return (
    <main className="container">
      <h1>css-clamp-gen</h1>

      <section className="panel">
        <h2>Single value</h2>
        <div className="grid">
          <label>
            Min size (rem)
            <input
              type="number"
              step="0.0625"
              value={minSize}
              onChange={(e) => setMinSize(parseFloat(e.target.value))}
            />
          </label>
          <label>
            Max size (rem)
            <input
              type="number"
              step="0.0625"
              value={maxSize}
              onChange={(e) => setMaxSize(parseFloat(e.target.value))}
            />
          </label>

          <label>
            Min viewport ({minViewport}px)
            <input
              type="range"
              min={280}
              max={768}
              step={1}
              value={minViewport}
              onChange={(e) => setMinViewport(parseInt(e.target.value))}
            />
          </label>
          <label>
            Max viewport ({maxViewport}px)
            <input
              type="range"
              min={768}
              max={1920}
              step={1}
              value={maxViewport}
              onChange={(e) => setMaxViewport(parseInt(e.target.value))}
            />
          </label>
        </div>

        <pre className="output">{value}</pre>
      </section>

      <ScalePanel
        minViewport={minViewport}
        maxViewport={maxViewport}
        onScaleChange={handleScaleChange}
      />

      <section className="panel">
        <h2>Preview</h2>
        <ul className="preview">
          {Object.entries(scale).map(([name, clamp]) => (
            <li key={name} style={{ fontSize: clamp }}>
              <code>{name}</code> <span>{clamp}</span>
            </li>
          ))}
        </ul>
      </section>

      <OutputPanel scale={scale} />
    </main>
  );
}
