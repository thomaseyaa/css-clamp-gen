import { useCallback, useMemo, useState } from "react";
import { getFormatter, listFormatters, type Scale } from "css-clamp-gen";

export interface OutputPanelProps {
  scale: Scale;
}

export function OutputPanel({ scale }: OutputPanelProps) {
  const formats = listFormatters();
  const [format, setFormat] = useState<string>(
    formats.includes("tailwind") ? "tailwind" : formats[0],
  );
  const [theme, setTheme] = useState("fontSize");
  const [prefix, setPrefix] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    if (Object.keys(scale).length === 0) {
      return "// Configure a scale above to see output";
    }
    try {
      const fmt = getFormatter(format);
      return fmt(scale, { options: { theme, prefix, group: theme } });
    } catch (err) {
      return err instanceof Error ? `Error: ${err.message}` : String(err);
    }
  }, [scale, format, theme, prefix]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may not be available outside a secure context.
      setCopied(false);
    }
  }, [output]);

  return (
    <section className="panel">
      <div className="panel-header">
        <h2>Output</h2>
        <button type="button" onClick={handleCopy} className="copy">
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="grid">
        <label>
          Format
          <select value={format} onChange={(e) => setFormat(e.target.value)}>
            {formats.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </label>
        {(format === "tailwind" || format === "dtcg") && (
          <label>
            {format === "tailwind" ? "Theme key" : "Group"}
            <input
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            />
          </label>
        )}
        {(format === "tailwind" || format === "css") && (
          <label>
            Prefix
            <input
              type="text"
              value={prefix}
              placeholder={format === "css" ? "fluid-" : ""}
              onChange={(e) => setPrefix(e.target.value)}
            />
          </label>
        )}
      </div>

      <pre className="output">{output}</pre>
    </section>
  );
}
