# ONI.guide

Interactive web toolkit for **[Oxygen Not Included](https://www.klei.com/games/oxygen-not-included)** — browse up-to-date recipes extracted directly from live game files, build auto-balanced production chains, and plan Auto-Sweeper coverage on a shareable grid.

**Live site:** [https://oni.guide](https://oni.guide)

## Features

### Production Chain Calculator (`#/calculator`)
Build, balance, and share complete colony resource chains right in the browser:
- **Resource & Power Matrix:** Add buildings, critters, plants, duplicants, geysers, or phase transitions and see per-row flows, net totals (`Σ`), and total wattage (`W`).
- **Auto-Balancing Chains:** Click any resource deficit in the totals row to pick a producer and automatically scale its count (`Auto`) to cover the exact shortage. Supports bidirectional auto-scaling and automatic expansion of unambiguous chains.
- **Tags, Choice Rows & Critter Diets:** Work with generic tags (`#Edible`, `#Raw Mineral`, etc.) or pick concrete materials (with surplus-aware matching), switch between recipe variants, and link grazing critter diets directly to plant growth rates.
- **Saved Builds:** Save named builds with notes locally in your browser.
- **Instant Link Sharing:** Every build is compressed into the URL hash — copy the link to share the exact setup without an account or backend.
- **Flexible Layout:** Toggle table transposition (swap rows and columns), show/hide the Power column, and use comfortably on both desktop and mobile.

### Recipes & Game Database (`#/recipes`)
- Fast fuzzy search across **1,000+ entities** and **870+ tag-grouped recipes** (buildings, critters, eggs, plants, seeds, foods, solids, liquids, gases, geysers, artifacts, and duplicants — including DLC content).
- Direct links to the ONI Wiki and one-click **Add to Calculator** from any recipe.
- Customizable display units (`°C / °F`, `Sec / Cycle`, `g / kg`, `Mass / kcal`) and Light / Dark / System themes.

### Layout Canvas (`#/canvas`)
- Interactive tile grid for sketching compact rooms and checking **Auto-Sweeper reach** using the in-game line-of-sight algorithm.
- Solid tile auto-tiling, rotatable Auto-Sweepers (`O` key), color-coded building footprints, and shareable URLs.

### Zero-Backend PWA
- Pure vanilla HTML, CSS, and ES modules — no build step, no framework overhead, no tracking.
- Installable as a Progressive Web App (PWA) with offline support via Service Worker (`sw.js`).

## Local Development

Because the app uses ES modules and `fetch()` for `/data/*.json`, serve the repository root with any static HTTP server:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then open [http://localhost:8000](http://localhost:8000).

## Updating Game Data (`exporter/`)

Instead of scraping wikis manually, `ONI.guide` extracts game data directly from a running copy of Oxygen Not Included using the C# mod in [`exporter/`](exporter/):

1. Build and deploy the dev mod (requires .NET SDK and an ONI installation):
   ```powershell
   .\exporter\deploy.ps1
   ```
   Pass `-OniManagedDir "<path>"` if your Steam library is in a custom location.
2. Launch Oxygen Not Included, enable **ONI.guide Data Exporter** in Mods, and restart to the Main Menu. The mod writes `exporter/out/raw_export.json` and exports missing icons.
3. Transform the raw dump into site JSON files under `data/`:
   ```bash
   python exporter/build_data.py
   ```
4. Manual corrections and special mechanics live in [`exporter/overrides.json`](exporter/overrides.json) and stable site IDs in [`exporter/id_map.json`](exporter/id_map.json).

## Project Structure

```text
.
├── index.html          # App shell, navigation, settings modal
├── manifest.json       # PWA manifest & shortcuts
├── sw.js               # Service Worker (network-first caching)
├── css/                # Styles and light/dark themes
├── js/
│   ├── main.js         # Entry point & SW registration
│   ├── router.js       # Hash-based SPA router
│   ├── data-store.js   # Data loader, tag index, unit formatting
│   ├── calculator-state.js # Production solver, auto-balance, URL compression
│   ├── pages/          # Recipes, Calculator, and Canvas views
│   └── canvas/         # Grid engine & Auto-Sweeper LOS math
├── data/               # Game entities, tags, and recipes JSON
├── images/             # Optimized WebP game sprites
└── exporter/           # C# ONI mod & Python data pipeline
```

## Contributing & Feedback

Bug reports, recipe/formula corrections, and feature suggestions are welcome via [GitHub Issues](https://github.com/robprane/oni-guide/issues) and Pull Requests!

## License & Disclaimer

Source code is licensed under the [MIT License](LICENSE).

*Oxygen Not Included* and all related game assets, icons, and names are the property of **Klei Entertainment Inc.** This is an unofficial community project and is not affiliated with Klei Entertainment.
