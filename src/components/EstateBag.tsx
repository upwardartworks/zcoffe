import { useEffect, useRef, useState } from "react";
import type { PRODUCTS } from "../data";
import { outline } from "../zambia";
export function EstateBag({ estate }: { estate: (typeof PRODUCTS)[number] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState("loading");
  const [angle, rotate] = useState(-0.28);
  const view = useRef<ReturnType<typeof import("./pouch").mountPouch> | null>(null);
  const start = useRef<{ x: number; y: number; a: number } | null>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let disposed = false;
    const fallback = () => {
      if (!disposed) setMode("light");
    };
    canvas.addEventListener("webglcontextlost", fallback);
    async function prepare() {
      try {
        const ctx = canvas.getContext("webgl2", { alpha: true, antialias: true });
        if (!ctx) {
          fallback();
          return;
        }
        const { mountPouch } = await import("./pouch");
        if (!disposed) {
          view.current = mountPouch(canvas, estate, ctx);
          setMode("3d");
        }
      } catch {
        fallback();
      }
    }
    void prepare();
    return () => {
      disposed = true;
      canvas.removeEventListener("webglcontextlost", fallback);
      view.current?.dispose();
      view.current = null;
    };
  }, [estate]);
  useEffect(() => {
    if (mode === "3d") view.current?.draw(angle);
  }, [angle, mode]);
  return (
    <figure className="pack-frame">
      <div
        className="pack-stage"
        data-renderer={mode}
        tabIndex={0}
        role="group"
        aria-label={estate.name + " illustrated coffee bag. Drag sideways or use arrow keys."}
        onKeyDown={(e) => {
          if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
            e.preventDefault();
            rotate((a) =>
              e.key === "Home" ? 0 : a + ((e.key === "ArrowRight" ? 1 : -1) * Math.PI) / 12,
            );
          }
        }}
        onPointerDown={(e) => {
          start.current = { x: e.clientX, y: e.clientY, a: angle };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const s = start.current;
          if (s) rotate(s.a + ((e.clientX - s.x) * Math.PI * 2) / e.currentTarget.clientWidth);
        }}
        onPointerUp={() => (start.current = null)}
        onLostPointerCapture={() => (start.current = null)}
        onPointerCancel={() => (start.current = null)}
      >
        <canvas ref={ref} aria-hidden="true" style={{ opacity: mode === "3d" ? 1 : 0 }} />
        {mode !== "3d" && (
          <div
            aria-hidden="true"
            className="light-pack"
            style={{ transform: "rotateY(" + angle + "rad)" }}
          >
            {["front", "right", "back", "left"].map((side, i) => (
              <div key={side} className={side} style={{ backgroundColor: estate.bagColor }}>
                <div>ZCOFFE</div>
                {i === 0 && (
                  <svg width="85" viewBox="0 0 680 560">
                    <path fill="#ffebca" d={outline} />
                  </svg>
                )}
                <b>{i % 2 === 0 ? estate.name : "ZM"}</b>
                {i % 2 === 0 && <div>{estate.origin}</div>}
                {i === 2 && <div>{estate.elevation || "Zambia"}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="pack-tools">
        {["Front", "Side", "Back", "Other side"].map((face, i) => (
          <button
            key={face}
            aria-pressed={Math.cos(angle + (i * Math.PI) / 2) > 0.93}
            onClick={() => rotate((-i * Math.PI) / 2)}
          >
            {face}
          </button>
        ))}
        <button onClick={() => rotate(-0.28)}>Reset</button>
      </div>
      <figcaption>
        Drag or swipe to turn. Use the arrow keys for a finer view. This is an original
        illustration, not official estate packaging.
      </figcaption>
    </figure>
  );
}
