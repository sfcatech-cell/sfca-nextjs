# Springforth website imagery

The built-in ImageGen tool produced the architectural illustration, sector assets and growth milestones. They are illustrative and do not depict a Springforth office, client or specific deal.

## Contact globe

The dotted land in `public/contact/globe.svg` uses [Natural Earth land polygons](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). The data is [public domain](https://www.naturalearthdata.com/about/terms-of-use/). The SVG uses an orthographic projection centred at 28° E, 26° N with a 12° clockwise rotation.

The markers and routes in `app/contact-globe.tsx` illustrate Springforth’s locations. Their coordinates use the 900 × 800 viewBox of the overlay. The CSS mask in `app/contact-globe.module.css` softens the dots behind the address at each screen size.

## Architecture

The optimized file is `public/skyline.webp`.

Create an ultra-wide cinematic 2.5:1 photographic background plate for the homepage of a prestigious Indian investment bank. It's an exquisite editorial architecture photograph, edge to edge, NO text or graphics. Dramatic upward view from street level of a cluster of closely spaced, extremely tall, sleek blue glass financial district office skyscrapers in blue hour light. Strict composition: the heroic sharply defined corner and roof peak of the main faceted tower is at x=72%, y=16%, its strong diagonals and beautiful curtain wall reaching to the bottom right corner and extending beyond the frame. Another tower enters cropped from the far right edge, and a smaller tower rising near center from below. Emphasize vertical perspective, beautiful rhythm of dark metallic mullions on glistening sapphire and rich cobalt blue mirrored glass, some scattered floors with elegant warm gold office lights, cool pale silver sky reflections on one face of the tower. Luminous deep blue evening sky, soft streaky clouds and pale light emerging behind the towers near the right center. The buildings fill and dominate the right half. Left 46 percent of image is very dark midnight navy blue sky with barely discernible clouds fading to deep ink navy, tranquil negative space for typography to be added later. The photo is powerful, crisp, modern and luxurious, high end architectural magazine cover photography, natural filmic highlights, atmospheric depth. No typography, no signage, no text, no logo, no UI, no lines or graphics, no people, no ground, no lens flare. Landscape, very wide panorama.

## Firm statistics and Why Springforth

Built-in ImageGen produced the transparent icon sheet. The website serves the nine illustrations separately as 228 × 228 WebP files in `public/icons/`. The `icon` fields in `facts` and `strengths` in `app/content.ts` pair each file with its text.

| Section | Files in reading order |
| --- | --- |
| Firm statistics | `calendar.webp`, `handshake.webp`, `coins.webp`, `globe.webp` |
| Why Springforth | `target.webp`, `briefcase.webp`, `research.webp`, `chart.webp`, `network.webp` |

### Generation prompt

```text
Use case: stylized-concept
Asset type: One transparent square CSS sprite sheet for a premium investment bank website. The sheet must be a precise three by three grid, nine square cells of identical size, used as one single background image. The grid is invisible. The icons will be displayed at 44 to 64 pixels.
Art direction: A cohesive family of miniature product renders, refined realistic three-dimensional corporate objects. Deep navy and sapphire blue enamel with restrained fresh lime green accents, polished brushed silver, clean ivory faces. Compact chunky shapes, precise bevels, soft reflections, tasteful small white highlights, big simple silhouettes. Consistent slight three-quarter view, facing the viewer, camera very slightly above, soft studio key light from upper left. Crisp high contrast edges for legibility on white. All objects the same optical size, each filling about 75% of the width or height of its cell and centered exactly. Keep generous, absolutely transparent margins on every side. All objects fully contained with no overlap.
Top row, left to right
1. Founding year. A desk calendar, navy header, two chunky silver binder rings, white page with six simple square navy date marks and one bright lime highlighted square. No numbers.
2. Deals completed. A clear professional handshake between two sculpted silver hands, two dark sapphire business suit cuffs, crisp white shirt cuffs and tiny lime cuff buttons. Just the joined hands with cuffs, clean and anatomically correct.
3. Transaction value. A group of three tidy short stacks of shiny warm gold coins, a single big gold coin standing in front with a raised dollar symbol. 
Middle row, left to right
4. Countries served. A rich sapphire enamel globe, silver continent shapes showing Asia and Africa, and one thin lime orbit with a small silver satellite dot.
5. Founder goals. A thick archery target with concentric white and navy rings, lime green bullseye, a single green-fletched dart in the center coming from upper right.
6. Partner involvement. Elegant structured navy business briefcase with a silver handle, a silver clasp, tiny lime detail on its seam.
Bottom row, left to right
7. Sector research. A large silver magnifying lens with navy handle across a stack of two business reports with a simple blue and lime pie chart on the white front sheet. No letters.
8. Market experience. A freestanding column chart, three solid rising deep blue bars with a bold lime green arrow sweeping upwards from left to right across the bars.
9. Business network. One large glossy navy central sphere linked by silver spokes to five smaller glossy blue and lime green satellites in a flat radial arrangement, a clear hub and spoke network.
Perfectly transparent alpha background, no ground, no cast shadows outside objects, no watermark. No tiles, frames, borders, grid lines, backplates, platforms, decoration, labels, typography or numbers. Only the embossed dollar symbol on the third pictogram.
```

## Sector illustrations

The optimized files in `public/sectors/` are `auto.webp`, `banking.webp`, `logistics.webp`, `pharma.webp`, `health.webp`, `energy.webp`, `media.webp`, `consumer.webp` and `technology.webp`.

An asset sheet of nine extremely refined, realistic miniature 3D industry objects on a fully TRANSPARENT background. Perfectly SQUARE image, precisely a 3 by 3 grid. All nine miniatures are separate isolated cutouts, no backing plates, no squares or cards, no borders, no ground plane. Each isolated object is precisely centered in its own evenly spaced invisible square cell, generous transparent space around every object to crop. The centers of the objects should be at (16.7%,16.7%), (50%,16.7%), (83.3%,16.7%), then (16.7%,50%), (50%,50%), (83.3%,50%), then (16.7%,83.3%), (50%,83.3%), (83.3%,83.3%). EACH OBJECT MUST FIT WITHIN THE MIDDLE 76 PERCENT OF ITS CELL. Make each of the nine objects equally prominent. No shadows outside objects. Web design use for a sophisticated premium investment bank on a dark navy website. Very sophisticated, photoreal industrial product render style, realistic miniature scale models. Unified materials, bright white, silver brushed metal, navy blue, cobalt glass, occasional lime green small details. Well illuminated from upper left. Readable at small sizes. A slightly elevated three quarter isometric perspective with exquisite details. FIRST ROW left to right: 1) A beautiful metallic silver modern sedan motor car facing to the left in three quarter front view; 2) a miniature white stone classical bank facade with triangular pediment and four columns, dark blue roof, NO text; 3) a modern white semi truck with a blue cargo container trailer driving towards left, 3/4 view. SECOND ROW: 4) a white pharmacy pill bottle with a ribbed cobalt blue lid, one plain blue stripe around bottle and two blue-white capsules leaning in front; 5) an elegant realistic navy blue and silver medical stethoscope coiled neatly, shiny silver chestpiece prominent; 6) two white wind turbines of different heights and an array of blue solar panels very close in front. THIRD ROW: 7) a professional silver and navy cinema camera with two circular film reels and a small lens; 8) two blue and silver luxury shopping bags with rope handles, a small lime accent; 9) a silver and blue microprocessor computer chip in perspective, shiny blue metal plate on top surrounded by tiny gold pins. No logos, absolutely NO text, no letters, no numbers, no framings, no backgrounds.

## Growth animation

The animation uses five individually optimized images in `public/growth/` named `capital.webp`, `opportunities.webp`, `structure.webp`, `execution.webp` and `growth.webp`. The sixth illustration was an alternative. The curve, timing and interactive captions are rendered in the browser using SVG, CSS and React.

An asset sheet of SIX isolated exquisite 3D product miniatures, all on fully TRANSPARENT background. Landscape 3:2 aspect ratio image, a perfect even 3 columns by 2 rows arrangement. 6 separate cutout objects. Exactly one object centered inside each invisible square cell, empty transparent margin on every side of every object, each object fills 70% of the height and width of its cell. Objects must not touch. No backing shapes, no stage, no tiles, no squares, no ground, no mirror below, no exterior cast shadow, no labels or dividers. A very cohesive premium investment banking brand. Style of hyperreal meticulously crafted miniature physical products, elevated 3/4 isometric perspective. Studio highlights from upper left. Rich deep navy and royal blue enamel, satin silver metals, small vivid apple green details, some gold coins. Very strong and simple silhouettes that read at tiny sizes on a pale misty surface. Very clean, not flat, not outline art, not childish.
TOP ROW left to right:
1. Capital needs: a beautiful stack of shiny gold coins and a second, shorter stack, with one upright bold gold coin with an embossed Indian rupee symbol ₹ leaning against the front. 
2. Evaluate opportunities: One large magnifying glass with a bold silver rim and navy handle leaning at 45 degrees across a miniature freestanding bar chart of three successively taller blue bars with last bar green, viewed through the lens. 
3. Tailored solutions: three chunky interlocked horizontal jigsaw puzzle pieces, deep blue, silver and bright apple green, forming a single 3-dimensional object viewed at a slant. 
BOTTOM ROW left to right:
4. Execute the plan: slim navy blue clipboard propped up at a slight angle, with a silver metal clip on top and white paper with three bold green check marks and three simple navy rules representing a completed checklist. 
5. Business growth: an architectural model of three progressively taller modern blue glass office towers, a vivid spring green curved arrow swooping upwards in front of the buildings pointing up to the right, no base. 
6. An alternate version of the business growth icon: a small blue glass office building backed by a pair of taller silver and blue glass skyscrapers, green treetops at ground level. 
All six miniatures are similar in size. White balanced daylight. No letters, logos, typography or numbers apart from the single rupee symbol on the first coin. No people. Keep all objects inside frame, centered in each cell.

## Existing assets

The [header logo](../public/springforth.webp) is a lossless WebP export of `Springforth_Logo_Sharp_8K.png` at 656 × 260 pixels, with the full artwork preserved. The [site icon](../public/icon.png) uses `springforth.png`. The [footer logo](../public/springforth-footer.png) uses the supplied transparent white and green PNG on the navy background.

The tree and bridge photographs come from [Springforth Capital Advisors](https://springforthcap.com/). The supplied 2026 corporate profile provided the IDFC FIRST Bank mark on page 3 and the staff portraits on pages 7 and 8, with the five updates below.

## Leadership and team portrait updates

The built-in ImageGen tool edited each supplied photo separately. Each square PNG was exported as a 512 × 512 WebP for the website. The site applies the circular crop in CSS.

| Supplied photo | Website file | SUBJECT in the prompt |
| --- | --- | --- |
| `CEO.png` | `public/leadership/kalyan.webp` | the man with short dark hair in a navy blazer and a blue checked shirt |
| `Rithwik.JPG` | `public/team/rithwik.webp` | the man with dark curly hair, small stud earring, broad smile, beige blazer and black shirt |
| `Kiran.JPG` | `public/team/kiran-kashyap.webp` | the man with silver glasses, short beard, blue blazer and white shirt |
| `Rishika.JPG` | `public/team/rishika.webp` | the woman wearing translucent pink glasses, gold chain and a blue and white pinstriped shirt |
| `Deepensha.JPG` | `public/team/dipeesha.webp` | the woman with wavy black hair and straight bangs, dark lipstick, black blazer and light grey blouse |

### Edit prompt

Use case: background replacement for a staff directory photo. The attached photograph is the edit target. Isolate SUBJECT in the foreground of this exact photo. Change only the background and crop. Preserve the original person exactly, including their precise face, expression, gaze, posture, features, hair and fine strands, skin texture and tone, natural asymmetries, shadows, original clothing and accessories. Use the original photographic foreground unchanged. No face regeneration, smoothing, beautification, relighting, alteration of proportions, or changes to clothing. Replace everything behind the person with a clean medium cool grey seamless photographic studio background, approximately #80818a, softly lit slightly lighter in the middle and a little darker near the edges. No venue, people, objects, pattern or lettering behind the subject. Provide a square 1:1 head and shoulders crop, centered with the full head in frame, natural headroom of 10% above the hair, eye line around 39% down, chin around 62%, shoulders and upper chest visible. Keep full square corners, no circular mask, no borders or text.
