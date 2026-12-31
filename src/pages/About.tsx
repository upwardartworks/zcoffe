import { PRODUCTS } from "../data";
import { useApp } from "../context/AppContext";
import { outline, stops, project, sources } from "../zambia";

const history = [
  [
    "Before 1914",
    "Two very different starts",
    "Coffee struggled at Chilanga. Seed sent to Mbala thrived, and other growers in the area began planting too.",
    sources.history,
  ],
  [
    "1958",
    "A cooperative at Nakonde",
    "Ikumi brought small-scale growers together. Their work is part of the history behind the later push for larger estates.",
    sources.history,
  ],
  [
    "1972",
    "Coffee north of Kasama",
    "The northern estate guide dates Kateshi’s establishment and Ngoli’s early coffee planting to this year.",
    sources.estates,
  ],
  [
    "1979 & 1992",
    "Two national coffee projects",
    "The first World Bank-supported programme began in July 1979. A second followed in March 1992, with an emphasis on expanding agricultural exports.",
    sources.history,
  ],
  [
    "2012",
    "A new chapter in the north",
    "Olam announced the acquisition of Northern Coffee Corporation, with plans to invest in Arabica production.",
    sources.olam,
  ],
] as const;

export const About = () => {
  const { place: active, setPlace: select, setCurrentPage, setActiveProductId } = useApp();
  const place = stops[active];
  return (
    <div className="atlas">
      <section className="field-guide" aria-labelledby="origins">
        <p className="folio">ZCOFFE &nbsp; / &nbsp; FIELD GUIDE &nbsp; 01</p>
        <h1 id="origins">Where Zambia grows coffee</h1>
        <p className="intro">
          From the highlands around Mbala to the foot of Munali Pass, explore seven profiles and the
          communities behind Zambia’s coffee history.
        </p>
        <div className="atlas-grid">
          <div className="atlas-map">
            <svg
              viewBox="0 0 732 572"
              aria-label="Interactive map of Zambia with five reference places"
              role="group"
            >
              <defs>
                <pattern id="ruled" width="52" height="52" patternUnits="userSpaceOnUse">
                  <path d="M0 52V0H52" stroke="#F5E6C8" strokeOpacity=".12" fill="none" />
                </pattern>
                <pattern
                  id="hatch"
                  width="7"
                  height="7"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(27)"
                >
                  <path d="M0 0V7" stroke="#704021" strokeOpacity=".13" strokeWidth="1.5" />
                </pattern>
              </defs>
              <rect width="732" height="572" fill="url(#ruled)" />
              <path d={outline} fill="#9c481f" transform="translate(3,6)" />
              <path
                d={outline}
                fill="#f1d7a0"
                stroke="#fff0ce"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path d={outline} fill="url(#hatch)" />
              <g textAnchor="middle" fontFamily="Oswald, sans-serif">
                <text x="211" y="320" fill="#673b25" fontSize="26" letterSpacing="7">
                  ZAMBIA
                </text>
                <text x="80" y="55" fontSize="20" fill="#f1d7a0">
                  N
                </text>
                <path d="M80 64L65 108L80 97L95 108Z" fill="#f1d7a0" />
              </g>
              {stops.map((item, i) => {
                const [x, y] = project(item.lng, item.lat),
                  [lx, ly] = item.label;
                const selected = i === active,
                  ink = selected ? "#ed7238" : "#2b1810";
                return (
                  <g
                    key={item.name}
                    role="button"
                    tabIndex={0}
                    aria-label={item.name}
                    aria-pressed={selected}
                    onClick={() => select(i)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        select(i);
                      }
                    }}
                    className="atlas-pin"
                  >
                    <path
                      d={`M${x} ${y} L${lx} ${ly}`}
                      stroke="#fff1d4"
                      strokeWidth="5"
                      fill="none"
                    />
                    <path
                      d={`M${x} ${y} L${lx} ${ly}`}
                      stroke="#472415"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    {selected && (
                      <circle
                        key={active}
                        cx={x}
                        cy={y}
                        r="10"
                        className="atlas-pulse"
                        fill="none"
                        stroke="#cc4815"
                        strokeWidth="3"
                      />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={selected ? 8 : 6}
                      fill={ink}
                      stroke="#fff7df"
                      strokeWidth="3"
                    />
                    <rect
                      className="tag"
                      x={lx - 77}
                      y={ly - 21}
                      width="154"
                      height="42"
                      rx="6"
                      fill={ink}
                      stroke="#f5e6c8"
                      strokeWidth="2"
                    />
                    <text
                      x={lx}
                      y={ly + 8}
                      fill={selected ? "#1e100a" : "#fff3db"}
                      textAnchor="middle"
                      fontFamily="Oswald, sans-serif"
                      fontSize="24"
                      fontWeight="600"
                    >
                      {item.name}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p>
              Town and landmark pins, not farm gates. Historical sites are included. Map:{" "}
              <a href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/">
                Natural Earth
              </a>{" "}
              · <a href="https://www.geonames.org/">GeoNames</a> (
              <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), adapted.
            </p>
          </div>
          <div className="field-card">
            <div className="place-switch">
              {stops.map((s, i) => (
                <button key={s.name} aria-pressed={i === active} onClick={() => select(i)}>
                  {s.name}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <div key={place.name} className="story">
                <p className="folio">{place.region}</p>
                <h2>{place.title}</h2>
                <p>{place.story}</p>
                <p className="location">
                  <a href={`https://www.geonames.org/${place.geo}/`}>
                    {place.name} · {Math.abs(place.lat).toFixed(4)}° S, {place.lng.toFixed(4)}° E
                  </a>
                </p>
                <a className="credit" href={place.source.url}>
                  {place.source.name} ↗
                </a>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PRODUCTS.filter((e) => e.place === active).map((e) => (
                    <button
                      key={e.id}
                      className="cursor-pointer border px-3 py-2 font-oswald text-base"
                      onClick={() => {
                        setActiveProductId(e.id);
                        setCurrentPage("detail");
                      }}
                    >
                      {e.name} ↗
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="timeline">
        <p className="folio">ZCOFFE &nbsp; / &nbsp; FIELD GUIDE &nbsp; 02</p>
        <h2>Five chapters in coffee history</h2>
        {history.map(([date, title, body, source]) => (
          <div className="era" key={date}>
            <strong>{date}</strong>
            <div>
              <h3>{title}</h3>
              <p>{body}</p>
              <a className="credit" href={source.url}>
                {source.name} ↗
              </a>
            </div>
          </div>
        ))}
        <p className="context">
          This guide covers selected growers and historical sites, not every grower in Zambia.
          Photographs and the illustrated coffee bags are editorial artwork, not official packaging.
          No producer affiliation is implied.
        </p>
      </section>
    </div>
  );
};
