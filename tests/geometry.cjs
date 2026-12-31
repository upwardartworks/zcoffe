// Structural checks for all four bag surfaces and each tasting wheel.
const assert = require("node:assert/strict");
const result = require("esbuild").buildSync({
  stdin: {
    contents:
      'export {panel} from "./src/components/pouch";export {cups} from "./src/cups";export {PRODUCTS} from "./src/data";export {stops,project,outline} from "./src/zambia"',
    loader: "ts",
    resolveDir: require("node:path").resolve(__dirname, ".."),
  },
  platform: "node",
  bundle: true,
  write: false,
});
const entry = { exports: {} };
new Function("module", "require", result.outputFiles[0].text)(entry, require);
const { panel, cups, PRODUCTS, project, stops, outline } = entry.exports;
const faces = [0, 1, 2, 3].map(panel);
for (let f = 0; f < 4; f++) {
  const geometry = faces[f],
    a = geometry.attributes.position,
    b = faces[(f + 1) % 4].attributes.position;
  for (const attribute of Object.values(geometry.attributes))
    assert(attribute.array.every(Number.isFinite));
  for (let y = 0; y <= 72; y++)
    for (const dim of ["getX", "getY", "getZ"])
      assert(Math.abs(a[dim](y * 57 + 56) - b[dim](y * 57)) < 0.00001, "Panel seam is open");
}
const polygon = outline
  .slice(1, -1)
  .split(" ")
  .map((pair) => pair.split(",").map(Number));
for (const s of stops) {
  const [x, y] = project(s.lng, s.lat);
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [a, b] = polygon[i],
      [c, d] = polygon[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) inside = !inside;
  }
  assert(inside, s.name + " must plot inside the national outline");
}
let count = 0;
for (const p of PRODUCTS) {
  assert(stops[p.place] && cups[p.id]?.length);
  for (const cup of cups[p.id]) {
    assert(cup.notes.length >= 2 && cup.notes.length <= 6 && cup.url.startsWith("https://"));
    assert(new Set(cup.notes).size === cup.notes.length);
    count++;
  }
}
console.log(
  "Checked 4 mesh seams, " +
    stops.length +
    " map positions, " +
    PRODUCTS.length +
    " profiles and " +
    count +
    " tasting records.",
);
