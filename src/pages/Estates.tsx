import { useState } from "react";
import { cups } from "../cups";
import { PRODUCTS } from "../data";
import { useApp } from "../context/AppContext";
export function Estates() {
  const [region, filter] = useState("All");
  const { setCurrentPage, setActiveProductId } = useApp();
  const entries = PRODUCTS.filter((e) => region === "All" || e.origin === region);
  return (
    <div className="max-w-6xl mx-auto py-12 px-5">
      <p className="font-mono text-sm uppercase tracking-widest">Zcoffe / The estate index</p>
      <h1 className="font-slab text-4xl md:text-6xl my-4">Seven places to discover</h1>
      <p className="font-serif max-w-2xl mb-7">
        Find an estate by its reference area. Each profile links to the records behind the story.
      </p>
      <div className="place-switch">
        {["All", "Kasama", "Mbala", "Munali Pass"].map((r) => (
          <button key={r} onClick={() => filter(r)} aria-pressed={region === r}>
            {r}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {entries.map((e) => (
          <button
            className="text-left cursor-pointer border-2 border-espresso-grind bg-white p-3 shadow-[5px_5px_0_#2B1810] hover:-translate-y-1 transition-transform"
            key={e.id}
            onClick={() => {
              setActiveProductId(e.id);
              setCurrentPage("detail");
            }}
          >
            <div
              className="p-6 text-white"
              style={{
                backgroundColor: e.bagColor,
                backgroundImage: "linear-gradient(135deg,#18090044,#18090012)",
              }}
            >
              <span className="font-mono tracking-widest text-xs">
                {e.badge} / {e.origin}
              </span>
              <div className="font-slab text-4xl py-7">{e.name}</div>
            </div>
            <p className="font-serif p-3 min-h-20">{e.description}</p>
            <span className="font-oswald text-sm tracking-widest px-3 pb-2 inline-block">
              {cups[e.id].length} TASTING PROFILES →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
