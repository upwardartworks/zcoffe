# zcoffe · Grind Coffee Co.

A coffee storefront that borrows its visual language from print. Layered photographs, kraft paper, postmarks and a receipt-style cart carry the design from the first scroll to checkout.

![Grind Coffee Co. homepage with oversized type, postage stamps and coffee photography on an orange paper background](docs/grind-storefront.png)

## Try the shopping flow

1. **Find a roast.** Filter the shop by roast or explore the experimental releases. Open a quick view to compare coffees without leaving the shelf.
2. **Explore the flavour.** Open Satori Blend and compare its tasting notes with the flavour wheel. Pick whole bean, espresso, filter or French press.
3. **Check the cart.** Add the same blend in two grinds. Each gets its own line on the receipt. Refresh the page and the cart stays in this browser.

Checkout is a front-end demonstration. It uses sample details and accepts no address or payment input. No order is sent.

## Inside the project

| Area | Design and implementation |
| --- | --- |
| [Home](src/pages/Home.tsx) | Layered photographs and paper textures move at different speeds as the pointer moves. |
| [Transitions](src/components/TileWipe.tsx) | A checkerboard wipe covers the change between views. |
| [Product detail](src/pages/ProductDetail.tsx) | Tasting notes, origin and a flavour wheel sit alongside the grind selector. |
| [Cart state](src/context/AppContext.tsx) | React context tracks each product and grind combination. Local storage keeps the cart between visits. |

## Start building

Use the editor you prefer. The storefront runs without a Lovable account, a database or payment credentials. It uses React, TypeScript, TanStack Start, Vite and Tailwind CSS.

### In your browser

[Open in GitHub Codespaces](https://codespaces.new/upwardartworks/zcoffe). Review the workspace options and any usage charges before creating it. The dev container installs dependencies on creation. Once setup finishes, run `npm run dev` and open **Ports → 8080 → Open in Browser**. Stop your workspace when finished.

### On your computer

Install [Node.js 24 with npm](https://nodejs.org/) and [Git](https://git-scm.com/). Run these commands in PowerShell, Terminal or your editor’s terminal:

```sh
git clone https://github.com/upwardartworks/zcoffe.git
cd zcoffe
npm run setup
npm run dev
```

Open the address printed by Vite, normally [localhost:8080](http://localhost:8080). Use Ctrl+C to stop the server.

- **No Git?** [Download the ZIP](https://github.com/upwardartworks/zcoffe/archive/refs/heads/main.zip), extract it and open the folder containing `package.json`. Run the last two commands.
- **Another cloud IDE?** Import this repository into a Node 24 workspace with native binary support. Use `npm run setup` as the install command, `npm run dev` as the start command and forward port 8080 privately.
- **Already use Bun?** Run `bun install --frozen-lockfile --ignore-scripts` in place of setup. Otherwise the setup script downloads Bun 1.5.0 via npx, without a global install. Both paths use the same `bun.lock`.

## Join in

[Read the contributor guide](CONTRIBUTING.md) for a first task, design feedback, build checks and help with installation. [Open an issue](https://github.com/upwardartworks/zcoffe/issues/new) to suggest an idea or share a reproducible bug.

The project began in Google AI Studio and was adapted for [Lovable](https://lovable.dev).
