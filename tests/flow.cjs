// Exercise the actual React components without a network connection or real customer data.
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const bundle = require("esbuild").buildSync({
  stdin: {
    contents:
      'import React from "react"; import {createRoot} from "react-dom/client"; import App from "./src/App";export function mount(){createRoot(document.getElementById("root")).render(<App/>)}',
    resolveDir: root,
    loader: "tsx",
  },
  bundle: true,
  platform: "node",
  write: false,
});
const { JSDOM } = require("jsdom"),
  assert = require("node:assert/strict");
const win = new JSDOM('<div id="root"></div>', {
  url: "https://example.test",
  pretendToBeVisual: true,
}).window;
Object.assign(global, {
  window: win,
  document: win.document,
  localStorage: win.localStorage,
  requestAnimationFrame: win.requestAnimationFrame,
  cancelAnimationFrame: win.cancelAnimationFrame,
});
win.scrollTo = () => {};
win.HTMLCanvasElement.prototype.getContext = () => null;
const entry = { exports: {} };
new Function("exports", "module", "require", bundle.outputFiles[0].text)(
  entry.exports,
  entry,
  require,
);
const app = entry.exports;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const buttons = () => [...document.querySelectorAll("button")];
const click = async (label, ms = 80) => {
  const button = buttons().find((el) =>
    (el.getAttribute("aria-label") || el.textContent).includes(label),
  );
  if (!button)
    throw Error(
      label +
        " not found: " +
        buttons()
          .map((e) => e.textContent)
          .join("|"),
    );
  assert(!button.disabled);
  button.click();
  await sleep(ms);
};
function noSales() {
  assert(
    !/\$\d|checkout|shipping|cart|buy now|order now|price:|ZMW|London|Yirgacheffe/i.test(
      document.body.textContent,
    ),
  );
  assert.equal(document.querySelectorAll("input").length, 0);
}
async function test() {
  app.mount();
  await sleep(400);
  const bar = document.querySelector("header");
  assert.equal(bar.dataset.scrolled, "false");
  win.scrollY = 100;
  win.dispatchEvent(new win.Event("scroll"));
  await sleep(120);
  assert.equal(bar.dataset.scrolled, "true");
  win.scrollY = 0;
  win.dispatchEvent(new win.Event("scroll"));
  await sleep(120);
  assert.equal(bar.dataset.scrolled, "false");
  noSales();
  await click("EXPLORE THE ESTATES", 650);
  const cards = () => buttons().filter((e) => e.textContent.includes("TASTING PROFILES"));
  assert.equal(cards().length, 7);
  noSales();
  for (const [name, n] of [
    ["Kasama", 3],
    ["Mbala", 3],
    ["Munali Pass", 1],
    ["All", 7],
  ]) {
    await click(name);
    assert.equal(cards().length, n);
  }
  await click("Kateshi", 600);
  await click("Extended fermentation");
  const notes = Array.from(document.querySelectorAll(".note-buttons button"));
  assert.equal(notes.length, 4);
  for (const option of notes) {
    option.click();
    await sleep(40);
    assert.equal(option.getAttribute("aria-pressed"), "true");
  }
  assert.equal(document.querySelector(".tasting-hint").previousElementSibling.children.length, 4);
  assert.equal(document.querySelectorAll(".tasting-grid svg [role=button]").length, 4);
  await click("Tropical profile");
  assert.equal(document.querySelectorAll(".note-buttons button").length, 6);
  await click("Washed");
  assert.equal(document.querySelectorAll(".note-buttons button").length, 3);
  noSales();
  assert(document.querySelector("canvas"));
  await click("Back");
  assert.equal(
    buttons()
      .find((b) => b.textContent === "Back")
      .getAttribute("aria-pressed"),
    "true",
  );
  await click("Reset");
  await click("Locate this area", 620);
  assert(document.body.textContent.includes("Kateshi, Ngoli"));
  assert.equal(document.querySelectorAll(".atlas-pin").length, 5);
  for (const [name, match] of [
    ["Mbala", "Isanya, Nsunzu"],
    ["Chilanga", "An early planting"],
    ["Munali Pass", "Mubuyu Farm"],
    ["Nakonde", "Ikumi growers"],
    ["Kasama", "Kateshi, Ngoli"],
  ]) {
    await click(name);
    assert(document.querySelector(".story").textContent.includes(match));
  }
  const pin = document.querySelector('[aria-label="Mbala"]');
  pin.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  await sleep(120);
  assert.equal(pin.getAttribute("aria-pressed"), "true");
  noSales();
  await click("THE JOURNAL", 600);
  const posts = () => document.querySelectorAll("main [role=button]");
  assert.equal(posts().length, 4);
  await click("GROWERS");
  assert.equal(posts().length, 1);
  await click("ALL");
  assert.equal(posts().length, 4);
  posts()[0].click();
  await sleep(120);
  assert(document.querySelector("article a"));
  await click("RETURN TO BULLETIN");
  assert.equal(posts().length, 4);
  noSales();
  await click("HOME", 600);
  await click("Toggle navigation");
  await click("Toggle navigation");
  console.log(
    "Passed: header scroll, seven profiles, area filters, detail, all five map locations, keyboard selection, journal, menu and non-commercial content.",
  );
}
test()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
