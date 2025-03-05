import { useMemo, useState } from "react";
import { generateClamp } from "css-clamp-gen";

export function App() {
  const [minSize, setMinSize] = useState(1);
  const [maxSize, setMaxSize] = useState(2);

  const value = useMemo(() => {
    try {
      return generateClamp({ minSize, maxSize });
    } catch (err) {
      return err instanceof Error ? `Error: ${err.message}` : String(err);
    }
  }, [minSize, maxSize]);

  return (
    <main className="container">
      <h1>css-clamp-gen</h1>

      <div className="row">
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
      </div>

      <pre className="output">{value}</pre>
    </main>
  );
}
