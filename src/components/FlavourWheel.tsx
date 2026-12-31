import { useState } from "react";
import { cups } from "../cups";

const palette = ["#a63627", "#226152", "#bf671e", "#7a3e68", "#36587b", "#735128"];
const hints: Record<string, string> = {
  "Firm body": "Notice the weight of the coffee on your tongue.",
  "Full body": "Look for a round, substantial mouthfeel.",
  "Bright acidity": "Notice the lively sensation along the sides of your tongue.",
  "Pink lemonade": "Compare the first citrus impression with the sweeter finish.",
  Floral: "Smell the cup as it cools. Does the fragrance remind you of flowers?",
  Herbs: "Notice any fresh, green aromas as you breathe out.",
  Spice: "Pay attention to the warm, aromatic finish after a sip.",
};
function point(angle: number, r: number) {
  return [160 + Math.sin(angle) * r, 160 - Math.cos(angle) * r].join(" ");
}
export function FlavourWheel({ id }: { id: string }) {
  const profiles = cups[id];
  const [lot, chooseLot] = useState(0);
  const [picked, pick] = useState(0);
  if (!profiles?.length) return null;
  const cup = profiles[lot],
    note = cup.notes[picked],
    step = (2 * Math.PI) / cup.notes.length;
  const highlight = (i: number) => (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.buttons === 0) pick(i);
  };
  return (
    <section className="tasting" aria-label="Tasting notes">
      <div>
        <p className="folio">THE CUP / TASTING NOTES</p>
        <h2>Flavour wheel</h2>
      </div>
      <p>
        {id === "luombe"
          ? "Both profiles describe blends of Luombe, Ngoli and Kateshi, not Luombe alone. "
          : ""}
        Each wheel reflects one published tasting. Equal slices identify notes, not intensity or
        added ingredients.
      </p>
      <div className="place-switch">
        {profiles.map((p, i) => (
          <button
            key={p.title}
            aria-pressed={lot === i}
            onClick={() => {
              chooseLot(i);
              pick(0);
            }}
          >
            {p.title}
          </button>
        ))}
      </div>
      <div className="tasting-grid">
        <svg viewBox="0 0 320 320" role="group" aria-label="Select a flavour">
          {cup.notes.map((n, i) => {
            const a = i * step - step / 2,
              b = a + step,
              mid = a + step / 2;
            const path = `M${point(a, 148)} A148 148 0 0 1 ${point(b, 148)} L${point(b, 83)} A83 83 0 0 0 ${point(a, 83)} Z`;
            return (
              <g
                role="button"
                aria-label={n}
                aria-pressed={i === picked}
                key={n}
                tabIndex={0}
                onPointerEnter={highlight(i)}
                onClick={() => pick(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    pick(i);
                  }
                }}
              >
                <path
                  d={path}
                  stroke="#fff8e8"
                  strokeWidth="3"
                  fill={palette[i]}
                  opacity={picked === i ? 1 : 0.73}
                />
                {picked === i && (
                  <path
                    d={`M${point(a + 0.03, 153)} A153 153 0 0 1 ${point(b - 0.03, 153)}`}
                    stroke="#29160d"
                    strokeWidth="5"
                    fill="none"
                    pointerEvents="none"
                  />
                )}
                <text
                  textAnchor="middle"
                  fill="white"
                  fontSize="19"
                  fontWeight="bold"
                  x={160 + 115 * Math.sin(mid)}
                  y={166 - 115 * Math.cos(mid)}
                  pointerEvents="none"
                >
                  0{i + 1}
                </text>
              </g>
            );
          })}
          <text
            x="160"
            y="143"
            textAnchor="middle"
            fill="#7c401c"
            fontFamily="monospace"
            fontSize="12"
          >
            NOTE 0{picked + 1}
          </text>
          <text
            x="160"
            y="173"
            textAnchor="middle"
            fontSize={note.length > 10 ? 17 : 22}
            fontFamily="Oswald, sans-serif"
            fill="#2b1810"
          >
            {note}
          </text>
        </svg>
        <div>
          <div className="note-buttons">
            {cup.notes.map((n, i) => (
              <button
                key={n}
                aria-pressed={i === picked}
                onPointerEnter={highlight(i)}
                onClick={() => pick(i)}
              >
                <span style={{ background: palette[i] }}>0{i + 1}</span>
                {n}
              </button>
            ))}
          </div>
          <p className="tasting-hint" aria-live="polite">
            {hints[note] ??
              "Notice the suggestion of " +
                note.toLowerCase() +
                ". Is it clearer in the aroma, the first sip or the finish?"}
          </p>
          <a className="underline text-sm" href={cup.url}>
            Tasting source: {cup.source} ↗
          </a>
        </div>
      </div>
    </section>
  );
}
