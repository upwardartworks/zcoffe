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
const win = new JSDOM('<main id="root"></main>', {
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
const count = () => buttons().filter((el) => el.textContent.includes("QUICK VIEW")).length;
async function test() {
  localStorage.setItem("grind_cart", "[null,{}]");
  app.mount();
  await sleep(350);
  await click("COFFEE SHOP", 600);
  assert.equal(count(), 6);
  for (const [filter, n] of [
    ["LIGHT & FRUITY", 3],
    ["DARK & SMOKY", 2],
    ["EXPERIMENTAL INSANE", 2],
    ["ALL ROASTS", 6],
  ]) {
    await click(filter);
    assert.equal(count(), n);
  }
  console.log("Home, shop, four roast filters OK");
  for (const grind of ["WHOLE BEAN", "FRENCH PRESS"]) {
    await click("QUICK VIEW");
    await click(grind);
  }
  await click("Open cart, 2");
  await click("Increase quantity");
  await click("Decrease quantity");
  assert.equal(JSON.parse(localStorage.grind_cart).length, 2);
  await click("DEMO CHECKOUT", 600);
  assert.equal(document.querySelectorAll("input").length, 0);
  await click("REVIEW DEMO");
  assert.equal(document.querySelectorAll("input").length, 0);
  assert(document.body.textContent.includes("41.95"));
  await click("RETURN TO STEP 1");
  await click("REVIEW DEMO");
  await click("COMPLETE DEMO");
  assert(document.body.textContent.includes("No order was placed"));
  await click("FINISH DEMO", 650);
  assert.equal(localStorage.grind_cart, "[]");
  console.log("Quick view, grinds, quantity, receipt, demo, reset OK");
  await click("ABOUT ETHOS", 560);
  await click("THE JOURNAL", 560);
  const posts = () => document.querySelectorAll('main [role="button"]');
  assert.equal(posts().length, 4);
  await click("MANIFESTO");
  assert.equal(posts().length, 1);
  await click("ALL");
  assert.equal(posts().length, 4);
  posts()[0].click();
  await sleep(80);
  assert(document.querySelector("article"));
  await click("RETURN TO BULLETIN");
  assert.equal(posts().length, 4);
  console.log("Journal category, All reset, article and back passed");
  await click("COFFEE SHOP", 600);
  await click("DETAILS", 600);
  await click("Espresso");
  await click("ADD TO CART");
  await click("Open cart, 1");
  await click("Remove from cart");
  assert.equal(localStorage.grind_cart, "[]");
  await click("Close cart");
  await click("SCRAPBOOK HOME", 560);
  await click("Toggle navigation");
  await click("Toggle navigation");
  console.log("About, Journal, home, menu OK");
}
test()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
