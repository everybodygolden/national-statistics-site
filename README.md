# Tally UK — the United Kingdom in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/everybodygolden/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/everybodygolden/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Tally UK is a national statistics site for the United Kingdom that runs entirely offline from its own static files, on desktop and on a phone. Every figure shows its source and the period it covers.

- **Overview**: eight headline figures (population, GDP growth, CPI inflation, unemployment, Bank Rate, pay, house prices, life expectancy), an inflation and interest-rate chart, a topic directory and the four nations at a glance.
- **Eight topic pages**: Economy, Prices & rates, Work & pay, Population, Society, Health, Housing and Environment. Each page has headline figures, charts with time-range buttons and a chart/table toggle, quick answers to common questions, and previous/next links.
- **Nations & regions**: a tile map of the 12 nations and regions, shaded by the chosen measure (population, density, house prices or GDP per head), with a ranked bar chart, a regional profile and a sortable table.
- **Data & sources**: a searchable, filterable index of every figure, chart and map, with a CSV download, notes on how to read the figures, and a list of the bodies that produce UK statistics.
- Light and dark themes, a phone menu, and keyboard-friendly controls.

Figures are compiled from published releases by the ONS, Bank of England, NHS England, DESNZ, MHCLG, NRS, NISRA and others. They are rounded and may since have been revised.

## Structure

```
app/index.html          page shell, navigation, script order
app/css/site.css        layout, type, components, phone layout
app/css/charts.css      chart marks, palette (light/dark), tooltip, tile map
app/js/format.js        namespace and number formatting
app/js/charts.js        SVG charts: line/step, bars, horizontal bars, share bar, sparkline
app/js/ui.js            KPI tiles, chart cards (range buttons, table view), source lines
app/js/data/*.js        one file per topic: figures, periods and sources
app/js/pages/*.js       overview, topic, regions and sources pages
app/js/app.js           hash router, menu and theme toggle
main.ts                 copies app/ and screenshots/ to /output and writes dossier.json
```

There is no framework and no build step. The scripts are classic deferred scripts, so `app/index.html` also works when opened straight from disk.

## Run it

```sh
node serve.ts            # http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=@body-every&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
