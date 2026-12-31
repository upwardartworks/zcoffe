# Work on zcoffe

ZCOFFE is an independent, educational guide to Zambian coffee. You can help by trying it on a phone, suggesting clearer copy, checking keyboard access or changing the code. No Lovable workspace invitation is needed.

## Share feedback

[Open an issue](https://github.com/upwardartworks/zcoffe/issues/new) with the screen, browser, device, steps, expected result and what happened instead. A cropped screenshot helps. Leave out passwords, customer information and private links.

## Make a change

1. Fork the repository. Clone your fork or open it in a Codespace. Follow the [setup guide](README.md#start-building). Use any editor.
2. Create a focused branch, for example `git switch -c fix/journal-filter`. Check for an existing issue before starting a large feature.
3. For a new entry, add a documented estate in `src/data.ts` and a tasting source in `src/cups.ts`. For geography, use `src/zambia.ts`. Identify approximate pins and distinguish a blend from a single-estate lot. Keep it non-commercial.
4. Test the change on a narrow and a wide screen. Run `npm run build` and `npx tsc --noEmit`. Review `git diff` before staging files. Do not commit generated route changes unless the routes changed.
5. Push your branch to your fork and open a pull request against `upwardartworks/zcoffe:main`. Describe what changed, how to reproduce it and anything still untested. Include a before/after image for visual work.

## Optional component checks

After project setup, run the following from the repository root with Node 24. Test packages install separately and are not needed to run the app.

```sh
npm install --prefix tests --no-package-lock
node tests/flow.cjs
node tests/geometry.cjs
```

The checks exercise navigation, the map, the flavour wheel, bag controls and journal categories using a simulated DOM. They do not render canvas graphics or verify touch gestures. Test those in a browser.

## Troubleshooting

- **Dependency conflict:** run `npm run setup` in a fresh checkout instead of forcing an npm install. The setup command uses Bun with the committed lockfile.
- **Blank preview:** check that you opened the Vite server, not a file on disk. Forward the port printed in the terminal. If port 8080 is occupied, use `npm run dev -- --port 8081`.
- **Photos or typefaces missing:** the design uses external images and fonts. Check your network or content blocker.

### Responsive review

Use the [layout review](https://zcoffe-demo.lovable.app/responsive.html) or open `/responsive.html` on your local server. Compare the same page at 390, 768 and 1280 CSS pixels. A narrow frame does not emulate touch, GPU drivers or an actual mobile device. For those checks, open the guide on a phone or tablet.
