import { useMemo, useState } from "react";
import { generateClamp } from "css-clamp-gen";

export function App() {
  const [minSize, setMinSize] = useState(1);
  const [maxSize, setMaxSize] = useState(2);
  const [minViewport, setMinViewport] = useState(320);
  const [maxViewport, setMaxViewport] = useState(1280);

  const value = useMemo(() => {
    try {
      return generateClamp({ minSize, maxSize, minViewport, maxViewport });
    } catch (err) {
      return err instanceof Error ? `Error: ${err.message}` : String(err);
    }
  }, [minSize, maxSize, minViewport, maxViewport]);

  return (
    <main className="container">
      <h1>css-clamp-gen</h1>

      <section className="grid">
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
      </section>

      <pre className="output">{value}</pre>
    </main>
  );
}
