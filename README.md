# ZCOFFE · A field guide to Zambian coffee

**[Explore the live guide](https://zcoffe-demo.lovable.app)** · [Contribute](CONTRIBUTING.md) · [Open in Codespaces](https://codespaces.new/upwardartworks/zcoffe)

Follow Zambia’s coffee history from the early plantings at Chilanga and Mbala to the growers of Nakonde, the northern estates and the farms around Munali Pass.

- **Estates:** explore seven profiles. Turn an illustrated coffee pouch by dragging, swiping, using the arrow keys or choosing a side. A CSS model is available without WebGL 2.
- **Flavour wheel:** compare 16 published tasting accounts. Select a cup and a note. Slice sizes are equal because these are descriptions, not measured scores. The Luombe examples are explicitly multi-estate blends.
- **About:** choose a location on a map of Zambia, follow a link to an estate or explore the historical timeline.
- **Journal:** read four short, sourced stories and filter them by subject.

The guide is educational and independent. The bag designs are original illustrations. Photographs provide atmosphere, not verification of where a plant was grown. This is a curated selection, not an exhaustive national register.

## Evidence and geography

- [Growing Coffee in Zambia](https://prospero.co.zm/app/uploads/2024/06/Growing-Coffee-In-Zambia.pdf) documents early planting, the Ikumi cooperative and the Coffee I and II projects. Early planting predates the 1970s estate expansion.
- [University of Zambia](https://dspace.unza.zm/handle/123456789/5543) covers Kateshi and Ngoli. [Northern Coffee Corporation’s 2020 guide](https://www.olamspecialtycoffee.com/media/mageworx/downloads/attachment/file/z/a/zambia_nccl_2020_estates_a5_booklet.pdf) describes five estates. Elevations, varieties and harvest windows refer to that guide, not current output.
- [Munali Coffee](https://www.munalicoffee.com/mubuyu-farm/) describes Mubuyu. [Mount Sunzu](https://mountsunzu.com/) and [Algrano](https://algrano.com/origins/zambia) document Mount Sunzu’s work. Each tasting account links to its own source in [cups.ts](src/cups.ts).
- [Natural Earth](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/) 1:10m Admin 0, v5.1.1, public domain. Zambia outline simplified to 0.008° and projected for the SVG. [GeoNames Zambia](https://download.geonames.org/export/dump/ZM.zip), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): five town or landmark coordinates, projected and labelled in [zambia.ts](src/zambia.ts). They are not surveyed farm entrances or delivery routes.

## Start building

Use the editor you prefer. The guide runs without a Lovable account, a database or API keys. It uses React, TypeScript, TanStack Start, Vite, Three.js and Tailwind CSS.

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
