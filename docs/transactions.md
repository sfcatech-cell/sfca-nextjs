# Selected Transactions

The company list, order, sectors and transaction categories come from the [Selected Transactions section on Springforth’s website](https://springforthcap.com/#transactions). The eleven logos use the supplied company artwork. The corporate profile’s deal and mandate pages remain excluded.

The public list supplies no transaction type for Euroteck, Gold Plus, Sun Pharma or Andromeda. Those entries have a null transaction value. The page displays a sector and a company description for each. Descriptions cover the businesses. Terms, amounts and counterparties are outside the scope of these summaries.

## Company sources

| Company | Supplied original (link opens the web version) | Background reading |
| --- | --- | --- |
| Vivimed Labs | [vivimed.png](../public/transactions/logos/vivimed.webp) | [Company profile](https://www.vivimedlabs.com/our-company/) and [annual report](https://www.vivimedlabs.com/wp-content/uploads/2025/09/Annual-Report-2025.pdf) |
| Varthana | [varthana.png](../public/transactions/logos/varthana.webp) | [School loans](https://varthana.com/school/loan-for-school/) and [student loans](https://varthana.com/student/) |
| Trackon Couriers | [trackon.png](../public/transactions/logos/trackon.webp) | [Delivery services](https://www.trackon.in/) |
| OSR Infra | [osr.png](../public/transactions/logos/osr.webp) | [Warehousing and trade centres](https://osrinfra.com/) |
| Motherhood Hospitals | [motherhood.png](../public/transactions/logos/motherhood.webp) | [Women’s and children’s care](https://www.motherhoodindia.com/) and [neonatal care](https://www.motherhoodindia.com/specialties/neonatology/) |
| GATI Limited | [gati.png](../public/transactions/logos/gati.webp) | [Gati’s distribution services](https://www.allcargogati.com/cms/annual-reports/February2025/Fe2y8CyEfApYvz5raT8l.pdf#page=16) |
| Denty's Dental Care | [dentys.jpg](../public/transactions/logos/dentys.webp) | [Dental services](https://in.linkedin.com/company/dentys) |
| Euroteck | [euroteck.png](../public/transactions/logos/euroteck.webp) | [Water treatment](https://euroteckindia.com/about-us/) |
| Gold Plus | [gold-plus.png](../public/transactions/logos/gold-plus.webp) | [Glass products](https://goldplusgroup.com/) and [solar glass](https://goldplusgroup.com/wp-content/themes/goldplus/pdf/catalogue/solar-glass-catalogue.pdf#page=4) |
| Sun Pharma | [sun-pharma.png](../public/transactions/logos/sun-pharma.webp) | [Medicine portfolio](https://sunpharma.com/about-us/) |
| Andromeda | [andromeda.png](../public/transactions/logos/andromeda.webp) | [Loan distribution](https://www.linkedin.com/company/andromedaloans) and [published overview](https://springforthcap.com/#transactions) |

## Assets and motion

The separate `delivery/Transaction-Logos/` folder contains the unchanged files in `Originals/` and the website copies in `WebP/`. Both use the company IDs in `app/transactions-data.ts`. The same folders are in `delivery/Springforth-Transaction-Logos.zip`.

To replace a logo, save its original under the matching ID and export a lossless WebP to `public/transactions/logos/<id>.webp`. Trim the outer margins and fit the artwork within 544 × 354 pixels while preserving its proportions. Keep Trackon’s red background. The selected tab displays the full-colour logo on white. Other tabs display monochrome logos on navy.

The illustrations in `public/transactions/<id>.webp` use the same IDs. They represent the industries and do not depict actual client assets.

The supplied `transactions.mp4` shows the tab change around 2.1 seconds and again around 3.3 seconds. Selection reveals the title, the short description and a growing illustration. The website implements that behaviour in React and CSS. No video or audio files are needed.

## Illustration prompts

The built-in ImageGen tool created two transparent sheets. In reading order the first six objects correspond to Vivimed Labs through GATI Limited, then the second sheet covers Denty's Dental Care through Andromeda. The last object on the second sheet is unused.

### Sheet 1

```text
A single premium production asset sheet for a corporate website, with SIX isolated detailed three-dimensional scale models. Landscape 3:2, a precise grid of THREE equal columns by TWO equal rows, TRANSPARENT background. Six independent separate objects, one precisely centered inside each invisible square cell, each contained within the middle 82 percent of its cell with clear transparent margins on all four sides. All six must be fully in frame and never touch. No dividers, no squares, no cards, no backdrops, no ground, no shadow outside objects, no bases except for objects that need them, no labels, absolutely NO typography, numbers or logos, no people. Each object is a beautifully crafted, sophisticated, ultra realistic commercial CGI product shot in elevated three-quarter view. Style of a Swiss industrial design exhibition, convincing materials, brushed metal, steel and glass, enamel navy blue details, highlights of vivid jade and teal, a little lime green, silver-white dominant. Clean, meticulous, bright from above and left, high legibility on a very pale surface, crisp edges, not cartoons or flat icons. Favor wide, substantial, visually striking silhouettes that would work individually in a wide hero layout.
TOP LEFT: High-end medical research laboratory microscope, white metal body with fine black and silver optics and stage, jade detailing on the objective lenses, and a small Erlenmeyer flask with turquoise liquid to one side.
TOP CENTER: Graduation mortarboard cap in midnight blue, gold tassel, on top of a stack of three thick ivory and navy textbooks, one small stack of gold coins close to the books.
TOP RIGHT: Express courier delivery van facing left, white body, striking teal angled stripe on side, small plain cardboard shipping parcels beside it.
BOTTOM LEFT: Agricultural grain storage complex with two beautiful corrugated chrome cylindrical grain silos and a small adjacent warehouse with dark blue metal roof and loading bay.
BOTTOM CENTER: A modern four-story maternity hospital building in white concrete and blue-green glass with a prominent green medical plus on the facade, green trees near its entrance.
BOTTOM RIGHT: A large modern long-haul truck facing left in front three-quarter view with a white cab, silver trims, many dark wheels and a navy container trailer with fine corrugation.
```

### Sheet 2

```text
A single premium production asset sheet for a corporate website, with SIX isolated detailed three-dimensional scale models. Landscape 3:2, a precise grid of THREE equal columns by TWO equal rows, TRANSPARENT background. Six independent separate objects, one precisely centered inside each invisible square cell, each contained within the middle 82 percent of its cell with clear transparent margins on all four sides. All six must be fully in frame and never touch. No dividers, no squares, no cards, no backdrops, no ground, no shadow outside objects, no bases except for objects that need them, no labels, absolutely NO typography, numbers or logos, no people. Each object is a beautifully crafted, sophisticated, ultra realistic commercial CGI product shot in elevated three-quarter view. Style of a Swiss industrial design exhibition, convincing materials, brushed metal, steel and glass, enamel navy blue details, highlights of vivid jade and teal, a little lime green, silver-white dominant. Clean, meticulous, bright from above and left, high legibility on a very pale surface, crisp edges, not cartoons or flat icons. Favor wide, substantial, visually striking silhouettes that would work individually in a wide hero layout.
TOP LEFT: High-end dentist's treatment chair in teal and white, with an overhead articulated exam light and attached instrument tray, exquisitely detailed.
TOP CENTER: A small-scale industrial water treatment facility with two open round steel settling tanks of sparkling aqua water side by side, catwalks and interconnected pipes and a small building with a navy roof.
TOP RIGHT: A factory steel A-frame transport rack supporting a thick vertical stack of several staggered, beautifully translucent large rectangular glass panes, visible glowing aqua glass edges and several panels fanned apart like samples of architectural glass.
BOTTOM LEFT: Three clear glass pharmaceutical vials with shiny silver and teal caps grouped with a silver blister pack of individual white tablets lying in front. No labels.
BOTTOM CENTER: A realistic elegant modern two-story home with a navy tiled sloped roof and white walls with broad glazed windows, a large silver house key and a couple of small stacks of gold coins in the foreground.
BOTTOM RIGHT: A precision industrial pharmaceutical manufacturing rotary tablet press with brushed steel case and clear glass protective panels, open mechanical details, small blue touch screen.
```
