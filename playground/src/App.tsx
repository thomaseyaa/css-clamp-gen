import { generateClamp } from "css-clamp-gen";

export function App() {
  const value = generateClamp({ minSize: 1, maxSize: 2 });

  return (
    <main>
      <h1>css-clamp-gen</h1>
      <pre>{value}</pre>
    </main>
  );
}
