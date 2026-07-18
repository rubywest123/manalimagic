import { useMemo } from "react";

/**
 * Lightweight CSS-only snowfall. Cheap, GPU-accelerated, no JS per frame.
 */
export function Snowfall({ count = 60 }: { count?: number }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const size = 1 + Math.random() * 3;
        return {
          key: i,
          left: Math.random() * 100,
          delay: -Math.random() * 20,
          duration: 12 + Math.random() * 18,
          size,
          opacity: 0.35 + Math.random() * 0.5,
          drift: (Math.random() - 0.5) * 40,
        };
      }),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {flakes.map((f) => (
        <span
          key={f.key}
          className="absolute top-0 rounded-full bg-white"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            filter: "blur(0.3px)",
            boxShadow: "0 0 6px rgba(255,255,255,0.6)",
            animation: `snowfall ${f.duration}s linear ${f.delay}s infinite`,
            // @ts-expect-error css var
            "--drift": `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}