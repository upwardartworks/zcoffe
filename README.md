# zcoffe · Grind Coffee Co.

A coffee storefront that borrows its visual language from print. Layered photographs, kraft paper, postmarks and a receipt-style cart carry the design from the first scroll to checkout.

![Grind Coffee Co. homepage with oversized type, postage stamps and coffee photography on an orange paper background](docs/grind-storefront.png)

## Try the shopping flow

1. **Find a roast.** Filter the shop by roast or explore the experimental releases. Open a quick view to compare coffees without leaving the shelf.
2. **Explore the flavour.** Open Satori Blend and compare its tasting notes with the flavour wheel. Pick whole bean, espresso, filter or French press.
3. **Check the cart.** Add the same blend in two grinds. Each gets its own line on the receipt. Refresh the page and the cart stays in this browser.

Checkout is a front-end demonstration. Use fictional details. It does not process payments or send orders to a roaster.

## Inside the project

| Area | Design and implementation |
| --- | --- |
| [Home](src/pages/Home.tsx) | Layered photographs and paper textures move at different speeds as the pointer moves. |
| [Transitions](src/components/TileWipe.tsx) | A checkerboard wipe covers the change between views. |
| [Product detail](src/pages/ProductDetail.tsx) | Tasting notes, origin and a flavour wheel sit alongside the grind selector. |
| [Cart state](src/context/AppContext.tsx) | React context tracks each product and grind combination. Local storage keeps the cart between visits. |

## Run locally

Built with React, TypeScript, TanStack Start, Vite and Tailwind CSS. The catalogue lives in [src/data.ts](src/data.ts).

With Node.js, npm and [Bun](https://bun.sh/) installed, use the committed lockfile so the versions match.

```sh
git clone https://github.com/upwardartworks/zcoffe.git
cd zcoffe
bun install --frozen-lockfile --ignore-scripts
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create a production build.

The project began in Google AI Studio and was adapted for [Lovable](https://lovable.dev).
