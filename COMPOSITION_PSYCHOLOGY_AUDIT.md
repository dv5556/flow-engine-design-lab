# The Flow Engine — Creative Director & Visual Psychology Audit

> **Scope:** Complete 40-permutation audit (`5` 4K backgrounds × `8` live Focus compositions `F0–F9`), Background ↔ Composition Smart Pairing Matrix (all 9 canvases in `visualPrefs.ts`), Keep / Fix / Prune verdicts toward a **Curated Elite 6–8 Roster**, and exact architectural blueprints for the **4 Brand-New Ultimate Compositions (`U1–U4`)** for Design Lab Board 11.
>
> **Audit Evidence:** High-resolution visual inspection of all 5 upgraded 4K background plates, all 4 procedural dark canvas WebPs, all 5 captured per-background `2×4` contact sheets (`sheet_day.png`, `sheet_nb1.png`–`sheet_nb4.png`), `repro_f7_3sounds.png`, and `manifest.json` (`1440×900` headless Edge CDP capture at `2026-12-24 12:59:16`).
>
> **Capture State Note:** Per `manifest.json`, `live-fixer`'s initial P0 patches (`FocusPage.tsx` mtime `12:57:38`, `visualPrefs.ts` mtime `12:57:38`) were already active during capture: `F0` shows the enlarged dial, `F5` includes the top-left `ACTIVE CADENCE` eyebrow, `F6`/`F8`/`F9` carry restored bottom utility controls, and `F7` has **zero vertical dividers** plus verified **`0.0px` column shift** when all 3 sounds are enabled (`col1 x=42 w=461`, `col2 x=527 w=631`, `col3 x=1182 w=216`, `Sound: 3 Active` button `x=1182 w=216 h=36`).

---

## Section 1 — Luminance & Visual-Weight Energy Map

All 5 flagship backgrounds share an extraordinary compositional discovery: **none of them are neutral wallpaper.** Each carries a deliberate high-energy optical ridge sweeping broadly from **Bottom-Left (BL) → Top-Right (TR)**, creating strong diagonal directional gravity and predictable quiet matte pockets.

### 1.1 Upgraded 4K Flagship Backgrounds

| Canvas Key | Display Name | Avg Luma | Energy Vector | High-Luminance / Busy Danger Zones (`%` x, y) | Safe Quiet Matte Pockets (`%` x, y) | Emotional Register |
|---|---|---:|---|---|---|---|
| `day` | **Champagne Silk** | `222.6` | Organic calligraphy ribbon sweep **BL → TR**, fanning wide across upper-right | **BL root:** `(0–30, 50–88)` · **Center bridge:** `(32–65, 34–76)` · **UR dense fan:** `(58–100, 0–58)` | **UL sanctuary:** `(0–52, 0–42)` · **LR porcelain calm:** `(64–100, 62–100)` | Warm editorial vellum, daylight atelier clarity |
| `nb_nocturne_silk` | **NB-1 · Nocturne Silk** | `41.5` | Sculpted molten-gold silk drapery rising **BC-L → TR** | **Diagonal specular fold:** `(18–56, 68–100)` → `(52–100, 0–78)` · **Peak glare TR:** `(72–100, 0–64)` | **UL–ML obsidian velvet:** `(0–64, 0–62)` *(largest dark pocket in suite)* · **BR corner shadow:** `(68–100, 82–100)` | Couture evening horology, candlelight brass |
| `nb_laminar_ink` | **NB-2 · Laminar Ink** | `29.6` | Liquid-silver S-curve streamlines **BL → C-low → TR** | **Bright silver crest:** `(24–80, 52–82)` curving up `(74–100, 14–56)` *(sharpest contrast edge — washes out translucent pills)* | **UL–TC midnight ink:** `(0–72, 0–48)` · **Lower-right ink trough:** `(68–100, 74–100)` | Precision aerospace ink, nocturnal depth coding |
| `nb_kintsugi_obsidian` | **NB-3 · Kintsugi Obsidian** | `32.0` | Sharp metallic gold fault-line branching **BC-L → C → TR / MR** | **Branching gold veins:** `(24–58, 60–100)` → `(52–100, 16–76)` · **Top fissure:** `(78–92, 0–24)` | **UL–ML monolith void:** `(0–64, 0–62)` · **Far lower-left shadow:** `(0–24, 62–100)` | Wabi-sabi discipline, sacred ceramic stillness |
| `nb_observatory_dusk` | **NB-4 · Observatory Dusk** | `47.3` | Diagonal volumetric sunbeam **TR → BC floor plane** (James Turrell skyspace) | **Sunbeam shaft:** `(46–100, 10–78)` · **Lit concrete floor ledge:** `(24–84, 84–100)` | **UL–ML dusk slate:** `(0–52, 0–82)` *(ultra-clean, zero lines)* · **Far BR shadow wall:** `(88–100, 42–100)` | Contemplative architecture, calm dusk observatory |

### 1.2 Procedural Legacy Dark Canvases (Reference Geometry)

| Canvas Key | Texture File | Optical Topology | Quiet Zone / Dial Home |
|---|---|---|---|
| `nocturne_silk` | `texture_dark_nocturne_silk.webp` | Exact dark twin of `day` Champagne Silk: gold calligraphy bundle **BL → TR** | Text **UL** `(0–52, 0–42)`, dial **right sweep** |
| `laminar_flow` | `texture_dark_laminar_flow.webp` | Horizontal parallel silver-gold streamlines parting cleanly around a **centered elliptical eye pocket** | Dial **dead-center** `(50%, 50%)`; calm upper/lower horizontal bands |
| `kintsugi_void` | `texture_dark_kintsugi_void.webp` | Minimal single diagonal gold hairline crack **BL → TR** with thin vertical branch | Huge serene matte **UL** & **LR** fields |
| `zen_sand` | `texture_dark_zen_sand.webp` | Concentric *karesansui* ripples centered at `(50%, 50%)` with subtle diagonal shadow veil | Dial **dead-center** echoing the ripple origin; minimal corner chrome |

### 1.3 Key Structural Insight for All Layouts
Because **all 5 flagship 4K plates** put their calmest, lowest-frequency matte space on the **Left / Upper-Left** and their brightest dramatic highlight on the **Right / Lower-Center-Right**:
1. **Left = Editorial Typography & Controls.** Serif headlines, duration pills, and `ACTIVE FOCUS` inputs achieve maximum contrast effortlessly in `(0–52%, 0–62%)`.
2. **Right = Solid Circular Chronometer (`FocusDial`).** The opaque porcelain/obsidian dial disc naturally masks the busy texture *behind* its numerals while turning the surrounding silk/gold/silver/sunbeam into a **museum-grade luminous aureole**.
3. **Inversion Penalty:** Any layout placing text on the **Right** (`F4`), frameless inputs directly over the **BL root** (`F5`, un-scrimmed `F8`), or translucent low-opacity pills directly over **MR bright crests** (`F7` col 3) immediately triggers contrast collisions.

---

## Section 2 — Full 40-Cell Scoring Matrix (`5 × 8`)

**Scoring Axes (`1–10` each, max `60`):**
- **FGL:** Figure-Ground Legibility (text & pill contrast against exact pixel background beneath)
- **NSR:** Negative-Space Rhythm (*Ma* / intentional breathing room vs. awkward dead void)
- **ESG:** Eye-Scan Gravity (natural TL→Focus→Dial→CTA flow aligned with canvas vectors)
- **FHU:** Fitts's / Hick's Usability (motor travel distance, cognitive chunking, clutter control)
- **CCS:** Control Completeness & Stability (full feature parity, popover safety, zero layout shift)
- **ECL:** Emotional Calm & Luxury Horology (craft cohesion, dial gravitas, M5 integration)

> **Critical Capture Defect Flagged (`repro_f7_3sounds.png`):** On `nb_laminar_ink` + `F7`, the **`0.0px` width lock PASSED**, *but* the bright liquid-silver wave ridge cuts straight behind the translucent right-column pills (`Sound: 3 Active`, `Shield: On · 0 Leaks`, `Complete Day`), **washing out `"Sound: 3 Active"` text legibility** to ~`2.2:1`. The same low-opacity translucency weakens `F7` col 3 on `nb_nocturne_silk` (`nb1_f7`) and `day_f7`. **Fix:** Give pill states (`terra-outline`, `sage-outline`, `champagne`) an opaque smoked/porcelain base scrim (`~0.88–0.92` alpha, zero live `backdrop-filter`).

### 2.1 `day` — Champagne Silk (`avg luma 222.6`)

| Layout | FGL | NSR | ESG | FHU | CCS | ECL | **Total** | Creative Director Cell Verdict |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **F0 · Classic Stack** | 8.0 | 6.5 | 7.5 | 7.5 | 9.0 | 7.5 | **46.0** | Enlarged dial fixes tiny-watch issue, but the 1356px full-width `ACTIVE FOCUS` bar slices clumsily across the rising golden silk. |
| **F2 · Studio Split ★** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **57.0** | **Benchmark.** Title owns serene UL cream pocket; opaque porcelain dial blooms effortlessly over the UR silk fan. |
| **F4 · Golden Spiral** | 6.0 | 7.0 | 7.0 | 8.5 | 9.0 | 6.5 | **44.0** | Inverted polarity: delicate serif headline and preset row crash straight into the busiest UR silk tangle. |
| **F5 · Baroque Diagonal** | 6.5 | 5.5 | 6.0 | 7.0 | 9.0 | 6.5 | **40.5** | `ACTIVE CADENCE` sits isolated above a huge empty UL trough; title & input drop straight onto the noisy BL silk root. |
| **F6 · Horizon Thirds** | 8.0 | 8.5 | 8.5 | 8.0 | 9.0 | 8.5 | **50.5** | Serene upper sky frames dial beautifully; hairline divider is faint on warm cream and bottom row feels slightly packed. |
| **F7 · Swiss Braun 4:6:2** | 7.5 | 7.0 | 6.5 | 6.5 | 8.5 | 7.0 | **43.0** | Clean without vertical borders, but left `Start Sprint` hangs lonely after ~420px dead gap and silk lines show behind right pills. |
| **F8 · Japanese Ma** | 8.5 | **9.5** | 7.5 | 7.5 | 9.0 | **9.5** | **51.5** | Poetic Kyoto breathing room with full controls restored; frameless BL objective subtly crosses silk root—needs hairline matte veil. |
| **F9 · Gutenberg Z-Funnel** | 7.5 | 6.5 | 6.5 | 6.0 | 9.0 | 7.0 | **42.5** | Floating objective shelf hangs awkwardly above the dial; `Start Sprint` feels exiled in the far BR corner. |

### 2.2 `nb_nocturne_silk` — NB-1 · Nocturne Silk (`avg luma 41.5`)

| Layout | FGL | NSR | ESG | FHU | CCS | ECL | **Total** | Creative Director Cell Verdict |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **F0 · Classic Stack** | 8.0 | 6.5 | 7.0 | 7.5 | 9.0 | 8.0 | **46.0** | Dial sits gracefully atop the lower gold drape, yet the wide objective bar feels rigid and cuts horizontally across obsidian space. |
| **F2 · Studio Split ★** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **10.0** | **57.5** | **Highest single cell in the entire 40-matrix.** Velvet obsidian pocket frames crisp copy; molten gold silk halo kisses the dial. |
| **F4 · Golden Spiral** | 5.0 | 6.5 | 6.5 | 8.0 | 9.0 | 6.0 | **41.0** | Severe inversion: `Time in flow.`, `Custom`, and `ACTIVE FOCUS` slam directly into blinding TR champagne satin highlights. |
| **F5 · Baroque Diagonal** | 6.0 | 5.5 | 6.0 | 7.0 | 9.0 | 6.5 | **40.0** | Huge lonely UL void above tiny eyebrow; headline and presets tangle right across the lower-left silk sweep. |
| **F6 · Horizon Thirds** | 8.0 | 9.0 | 8.5 | 8.0 | 9.0 | 9.0 | **51.5** | Stunning gallery print upper sky; only minor friction where bottom-left preset pills touch the glowing lower silk fold. |
| **F7 · Swiss Braun 4:6:2** | 6.0 | 6.5 | 6.5 | 6.5 | 8.0 | 6.5 | **40.0** | Bright gold satin cuts right behind translucent right-bay buttons (`Soundscape`, `Shield`, `Complete Day`), eroding legibility. |
| **F8 · Japanese Ma** | 8.5 | **9.5** | 7.5 | 7.5 | 9.0 | **9.5** | **51.5** | Ultra-luxurious evening sanctuary; frameless BL objective slightly clips the rising gold fold (`"...Balance She"` fades softly). |
| **F9 · Gutenberg Z-Funnel** | 7.5 | 6.5 | 6.5 | 6.0 | 9.0 | 7.5 | **43.0** | Dark velvet wraps dial nicely, but the floating center input bar and exiled BR button break cohesive intimacy. |

### 2.3 `nb_laminar_ink` — NB-2 · Laminar Ink (`avg luma 29.6`)

| Layout | FGL | NSR | ESG | FHU | CCS | ECL | **Total** | Creative Director Cell Verdict |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **F0 · Classic Stack** | 8.0 | 7.0 | 7.5 | 7.5 | 9.0 | 8.0 | **47.0** | Deep ink makes the porcelain-accented dial pop; lower silver wave arcs neatly behind `Start Sprint`, though input bar is over-wide. |
| **F2 · Studio Split** | **9.5** | 9.0 | **9.0** | **9.5** | **9.5** | **9.5** | **56.0** | Crisp midnight contrast left; dial rides the surging liquid-silver crest cleanly. Right-edge M5 sits right near bright silver curve. |
| **F4 · Golden Spiral** | 4.5 | 6.0 | 6.0 | 8.0 | 9.0 | 5.5 | **39.0** | **Lowest cell in matrix.** White `flow.` italic literally collides with the razor-bright silver laminar ribbon crest on the right. |
| **F5 · Baroque Diagonal** | 6.5 | 5.5 | 6.0 | 7.0 | 9.0 | 7.0 | **41.0** | Uncomfortably empty UL midnight cavity; lower-left cluster presses into the silver wave's rising belly. |
| **F6 · Horizon Thirds ★** | **9.0** | **9.5** | **9.0** | 8.5 | **9.5** | **10.0** | **55.5** | **Architectural knockout.** Liquid-silver S-curve glides *horizontally beneath* the centered dial like liquid mercury over the console ledge. |
| **F7 · Swiss Braun 4:6:2** | **4.5** | 6.5 | 6.5 | 6.5 | 8.0 | 6.0 | **38.0** | **`repro_f7_3sounds.png` defect:** `0.0px` shift verified, *but* glaring silver ridge obliterates `"Sound: 3 Active"` text legibility inside translucent pill. |
| **F8 · Japanese Ma** | 8.0 | 9.0 | 7.5 | 7.5 | 9.0 | 9.0 | **50.0** | Serene ink void aloft, gorgeous contrast on title; lower-left frameless text slightly grazes the dark laminar inflection. |
| **F9 · Gutenberg Z-Funnel** | 7.5 | 7.0 | 6.5 | 6.0 | 9.0 | 7.5 | **43.5** | Silver arc cradles the centered dial pleasantly, yet detached floating input bar + distant BR CTA still feel pieced together. |

### 2.4 `nb_kintsugi_obsidian` — NB-3 · Kintsugi Obsidian (`avg luma 32.0`)

| Layout | FGL | NSR | ESG | FHU | CCS | ECL | **Total** | Creative Director Cell Verdict |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **F0 · Classic Stack** | 8.5 | 7.0 | 7.5 | 7.5 | 9.0 | 8.5 | **48.0** | Gold fracture frames the enlarged centered dial poetically; full-width input bar still visually heavier than the razor gold seams. |
| **F2 · Studio Split** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **57.0** | Left copy enjoys museum-grade matte charcoal void; golden kintsugi seam slices organically behind the dial like an artisan joinery ring. |
| **F4 · Golden Spiral** | 5.5 | 6.5 | 6.5 | 8.0 | 9.0 | 6.5 | **42.0** | Secondary gold cracks cross straight behind right-side typography and preset pills; wastes the giant pristine left matte canvas. |
| **F5 · Baroque Diagonal** | 7.0 | 5.5 | 6.0 | 7.0 | 9.0 | 7.0 | **41.5** | Lower-left crack root grazes the objective input while the immense matte charcoal upper-left sits oddly under-utilized. |
| **F6 · Horizon Thirds** | 8.5 | 9.0 | 8.5 | 8.5 | 9.0 | 9.0 | **52.5** | Elegant wabi-sabi display plinth; gold fissures read cleanly below and right of the dial without disturbing reading zones. |
| **F7 · Swiss Braun 4:6:2** | 6.5 | 6.5 | 6.5 | 6.5 | 8.0 | 7.0 | **41.0** | Gold seam threads right through col 3 `Shield` & `Complete Day` pills; lonely bottom-left CTA breaks Swiss tension. |
| **F8 · Japanese Ma ★** | **9.0** | **10.0** | 8.0 | 7.5 | 9.0 | **10.0** | **53.5** | **Gallery masterpiece.** Pure *Ma* meets Japanese *Kintsugi*—vast obsidian silence honors the single gold seam with zero competing ornament. *(Minor: add subtle bottom matte veil behind BL objective.)* |
| **F9 · Gutenberg Z-Funnel** | 8.0 | 7.0 | 6.5 | 6.0 | 9.0 | 8.0 | **44.5** | Kintsugi texture elevates the visual tone, yet detached mid-screen objective shelf and corner-exiled CTA remain structurally awkward. |

### 2.5 `nb_observatory_dusk` — NB-4 · Observatory Dusk (`avg luma 47.3`)

| Layout | FGL | NSR | ESG | FHU | CCS | ECL | **Total** | Creative Director Cell Verdict |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| **F0 · Classic Stack** | 8.5 | 7.5 | 8.0 | 7.5 | 9.0 | 8.5 | **49.0** | Lit floor ledge anchors `Start Sprint` like a stage spotlight; wide upper input bar slightly clips into the entering sunbeam at TR. |
| **F2 · Studio Split ★** | **9.5** | **9.5** | **9.5** | **9.5** | **9.5** | **10.0** | **57.5** | **Co-highest single cell in matrix.** James Turrell sunbeam strikes the dial directly like a gnomon; left copy rests in cool slate dusk. |
| **F4 · Golden Spiral** | 6.0 | 6.5 | 6.5 | 8.0 | 9.0 | 6.5 | **42.5** | Brightest warm sunbeam blasts straight across the right-hand serif headline (`flow.`), softening contrast and wasting the serene shadow wall. |
| **F5 · Baroque Diagonal** | 8.5 | 6.5 | 7.0 | 7.0 | 9.0 | 8.5 | **46.5** | *Best canvas for `F5`* (lower-left is clean slate shadow and dial catches sunbeam dead-on), yet the tall dead void above title still reads disconnected. |
| **F6 · Horizon Thirds ★** | **9.5** | **9.5** | **9.0** | 8.5 | **9.5** | **10.0** | **56.0** | **Uncanny architectural sync.** The image's painted concrete floor horizon aligns naturally with `F6`'s lower console border—like a real physical observatory desk. |
| **F7 · Swiss Braun 4:6:2** | 7.5 | 6.5 | 6.5 | 6.5 | 8.5 | 7.5 | **43.0** | Sunbeam bathes right column softly (far cleaner than `NB-2`), though lonely lower-left CTA gap and tight col 3 persist. |
| **F8 · Japanese Ma** | **9.0** | **9.5** | 8.0 | 7.5 | 9.0 | **9.5** | **52.5** | Deep twilight meditation chamber; lit floor plane grounds bottom utility bar naturally. Needs only slight scrim behind BL input. |
| **F9 · Gutenberg Z-Funnel** | 8.5 | 7.0 | 7.0 | 6.0 | 9.0 | 8.5 | **46.0** | Soft slate dusk eases the floating bar tension somewhat, yet far-BR CTA still breaks muscle memory. |

### 2.6 Cross-Canvas Mean Score Summary

| Rank | Layout | Day | NB-1 | NB-2 | NB-3 | NB-4 | **Mean / 60** | Best Canvas | Worst Canvas |
|---:|---|---:|---:|---:|---:|---:|---:|---|---|
| **1** | **F2 · Studio Split** | 57.0 | **57.5** | 56.0 | 57.0 | **57.5** | **57.0** | `NB-1` / `NB-4` | `NB-2` |
| **2** | **F6 · Horizon Thirds** | 50.5 | 51.5 | **55.5** | 52.5 | **56.0** | **53.2** | `NB-4` | `Day` |
| **3** | **F8 · Japanese Ma** | 51.5 | 51.5 | 50.0 | **53.5** | 52.5 | **51.8** | `NB-3` | `NB-2` |
| **4** | **F0 · Classic Stack** | 46.0 | 46.0 | 47.0 | 48.0 | 49.0 | **47.2** | `NB-4` | `Day` / `NB-1` |
| **5** | **F9 · Gutenberg Z-Funnel** | 42.5 | 43.0 | 43.5 | 44.5 | 46.0 | **43.9** | `NB-4` | `Day` |
| **6** | **F5 · Baroque Diagonal** | 40.5 | 40.0 | 41.0 | 41.5 | 46.5 | **41.9** | `NB-4` | `NB-1` |
| **7** | **F4 · Golden Spiral** | 44.0 | 41.0 | 39.0 | 42.0 | 42.5 | **41.7** | `Day` | `NB-2` |
| **8** | **F7 · Swiss Braun 4:6:2** | 43.0 | 40.0 | 38.0 | 41.0 | 43.0 | **41.0** | `Day` / `NB-4` | `NB-2` |

---

## Section 3 — Definitive Background ↔ Composition Smart Pairing Matrix

Designed for Flow Studio's **`Best Match ★`** badge (on `#1`, optional subtle tag on `#2`) and optional **`Auto-Pair with Canvas`** toggle (**OFF by default**; manual layout click always overrides cleanly without turning the toggle off).

### 3.1 Pairing Table (All 9 Canvases in `visualPrefs.ts`)

| Canvas Key | Type | `#1 Best Match ★` | `#2 Strong Match` | Compatible | Avoid | Architectural Why |
|---|---|---|---|---|---|---|
| `day` | 4K Flagship | **`f2` (Studio Split)** | **`f8` (Japanese Ma)** | `f6`, `classic` | `f4`, `f5`, `f7` | Clean UL vellum pocket holds delicate Georgia serif; right silk fan elevates porcelain dial. |
| `nb_nocturne_silk` | 4K Flagship | **`f2` (Studio Split)** | **`f8` (Japanese Ma)** | `f6`, `classic` | `f4`, `f5`, `f7` | Largest matte obsidian void on left; golden silk drapery frames the dark dial like a jewelry display. |
| `nb_laminar_ink` | 4K Flagship | **`f6` (Horizon Thirds)** | **`f2` (Studio Split)** | `f8`, `classic` | `f4`, `f7` | Horizontal liquid-silver S-curve glides gracefully beneath centered dial; right-bay pills clash with silver crest in `f7`. |
| `nb_kintsugi_obsidian` | 4K Flagship | **`f8` (Japanese Ma)** | **`f2` (Studio Split)** | `f6`, `classic` | `f4`, `f7`, `f9` | Cultural & tonal perfection: spacious *Ma* lets the single gold ceramic fracture breathe without noise. |
| `nb_observatory_dusk` | 4K Flagship | **`f2` (Studio Split)** | **`f6` (Horizon Thirds)** | `f8`, `classic`, `f5` | `f4`, `f7` | Sunbeam hits `f2` dial like a gnomon; painted concrete floor aligns seamlessly with `f6`'s lower dock. |
| `nocturne_silk` | Procedural | **`f2` (Studio Split)** | **`f8` (Japanese Ma)** | `f6`, `classic` | `f4`, `f5` | Exact dark optical twin of Champagne Silk (`BL → TR` fine-line gold calligraphy). |
| `laminar_flow` | Procedural | **`f6` (Horizon Thirds)** | **`classic` (Classic Stack)** | `f2`, `f8` | `f4`, `f5` | Symmetrical centered elliptical eye pocket is *literally shaped* to cradle a centered chronometer. |
| `kintsugi_void` | Procedural | **`f8` (Japanese Ma)** | **`f2` (Studio Split)** | `f6`, `classic` | `f4`, `f9` | Ultra-minimal hairline gold seam shines loudest inside generous *Ma* emptiness. |
| `zen_sand` | Procedural | **`f6` (Horizon Thirds)** | **`f8` (Japanese Ma)** | `classic`, `f2` | `f5`, `f7` | Concentric *karesansui* ripples emanate directly from `(50%, 50%)`—made for centered upper-sky dials. |

### 3.2 Exact Copy-Paste TypeScript Snippet (`visualPrefs.ts`)

```ts
export type CanvasPairingKey = 'day' | DarkCanvasId;

export const CANVAS_RECOMMENDED_LAYOUTS: Record<
  CanvasPairingKey,
  readonly [HeroLayoutId, HeroLayoutId]
> = {
  day: ['f2', 'f8'],
  nb_nocturne_silk: ['f2', 'f8'],
  nb_laminar_ink: ['f6', 'f2'],
  nb_kintsugi_obsidian: ['f8', 'f2'],
  nb_observatory_dusk: ['f2', 'f6'],
  nocturne_silk: ['f2', 'f8'],
  laminar_flow: ['f6', 'classic'],
  kintsugi_void: ['f8', 'f2'],
  zen_sand: ['f6', 'f8'],
};
```

> **Note for `live-fixer` & `lab-architect`:** Every ID strictly matches `HeroLayoutId` (`'classic' | 'f2' | 'f4' | 'f5' | 'f6' | 'f7' | 'f8' | 'f9'`). Element `[0]` drives the **`Best Match ★`** pill badge and the `Auto-Pair with Canvas` action; element `[1]` can optionally carry a subtle secondary `Match` tag.

---

## Section 4 — Keep / Fix / Prune Verdict (`F0–F9` → Curated Elite 6–8 Roster)

Balancing your stated preferences with empirical visual scoring across all 40 permutations:

| Code | Layout | Verdict | Rationale & Exact Required Action |
|---|---|---|---|
| **F2** | Studio Split | **KEEP (Default ★)** | #1 overall (`57.0/60`), user favorite, unmatched harmony on Day Silk, Nocturne, Kintsugi, and Observatory. Lock as permanent `DEFAULT_VISUAL_PREFS.heroLayout`. |
| **F8** | Japanese Ma | **KEEP + MICRO-POLISH** | #3 overall (`51.8/60`), #1 on Kintsugi (`53.5`), full controls restored. Add a whisper-quiet translucent matte bottom-border pill backing behind the BL `ACTIVE FOCUS` input so text never drops over bright silk roots. |
| **F6** | Horizon Thirds | **KEEP + MICRO-POLISH** | #2 overall (`53.2/60`), #1 on Laminar (`55.5`) & runner-up on Observatory (`56.0`). Controls restored; next polish is slimming the bottom 3-column row into a unified single-line console (previewed directly as **`U3`** in Board 11!). |
| **F0** | Classic Stack | **FIX (Heritage Option)** | Enlarged `1.20×` dial solved the "too small" complaint (`47.2/60`). **Remaining polish:** cap `ACTIVE FOCUS` bar to `maxWidth: 740px; margin: 16px auto 0;` so it stops slicing 1356px edge-to-edge across the artwork. |
| **F7** | Swiss Braun 4:6:2 | **FIX (Horology Specialist)** | Vertical divider removal + `0.0px` 3-sound lock both succeeded (`216px` bay rock-solid). **Two real defects remain:** (1) raise pill fill opacity (`rgba` smoked/porcelain base, zero live blur) to eliminate `repro_f7_3sounds.png` text washout over bright silver/gold waves; (2) group `Start Sprint` closer below presets instead of `marginTop: 'auto'` (removes the awkward ~420px dead gap in col 1). |
| **F4** | Golden Spiral | **PRUNE** | `41.7/60` (`#7`, lowest cell `39.0` on Laminar). NN/g eye-tracking rejects logarithmic spiral UI scanning, and placing text on the right collides head-on with high-luminance highlights on **all 5** 4K canvases. |
| **F5** | Baroque Diagonal | **PRUNE** *(superseded by `U1`/`U4`)* | `41.9/60`. User flagged awkward whitespace/odd feel; even with `ACTIVE CADENCE` eyebrow, the inverted BL-text / giant-UL-void geometry fights every wave root except dusk slate. |
| **F9** | Gutenberg Z-Funnel | **PRUNE** *(superseded by `U2`/`U3`)* | `43.9/60`. User found it slightly odd/disconnected; floating mid-air objective bar + far-BR exiled CTA creates long diagonal motor jumps during repeat deep-work sessions. |

### Resulting Curated Elite Roster Roadmap
- **Phase 1 (Live Now, 5 Keepers/Fixed):** `F2` (Default ★), `F6`, `F8`, `F0` *(Heritage)*, `F7` *(Horology)*
- **Phase 2 (Board 11 Shootout → Promote 1–3 Winners):** User picks favorites from **`U1` · `U2` · `U3` · `U4`** to finalize a **Curated Elite 6–8 Roster** (zero filler, zero broken pairings, 100% control parity everywhere).

---

## Section 5 — Architectural Blueprints for the 4 Ultimate Compositions (`U1–U4`)

**Universal Engineering Invariants (apply to ALL 4):**
1. **Zero live CSS `backdrop-filter: blur(...)`** anywhere — use high-craft opaque/semi-opaque semantic surfaces (`--surface-panel`, `--surface-elevated`, `--surface-input`) and `--border-hairline` / `--border-subtle`.
2. **Zero idle CPU:** All Standby ↔ Running transitions are pure GPU-composited `opacity` and `transform` CSS transitions (`420ms–620ms cubic-bezier(0.22, 1, 0.36, 1)`) triggered strictly on `isRunning` state change—zero `requestAnimationFrame` loops or idle keyframes at rest.
3. **100% Control Parity (every composition):** Title, Presets (`25m / 90m / 5m / Custom`), `ACTIVE FOCUS` input, Intention Pill slot, `MorphSprintButton` CTA, `Auto-Loop`, `Soundscape` popover (width-locked label: `'Soundscape: Off'` / `'Sound: Brownian'` / `'Sound: 2 Active'` / `'Sound: 3 Active'`, `0.0px` shift), `Focus Shield`, `Complete Day`, `Mini-HUD`, and `FocusMascotCompanion` (`M5`).
4. **Popover Placement Safety:** Bottom-docked `Soundscape` popovers ALWAYS open **upward** (`bottom: 44px; top: auto;`) inside the viewport with `z-index: 500`.

---

### `U1` · Asymmetric Horological Gallery
> *Philosophy:* Treat the 4K canvas like a priceless museum painting. Anchor every UI element firmly inside the calm matte left/upper-left sanctuary while giving the circular chronometer an unobstructed **art-gallery stage** on the right—zero text or pills ever touch the silk/silver/gold/sunbeam highlights.

- **Best Paired Backgrounds:** `nb_nocturne_silk`, `day`, `nb_observatory_dusk`, `nb_kintsugi_obsidian`
- **Desktop CSS Grid Math (`1440×900`):**
  ```css
  .u1-root {
    display: grid;
    grid-template-rows: minmax(0, 1fr) 54px;
    padding: 28px 44px 20px;
    gap: 12px;
  }
  .u1-stage {
    display: grid;
    grid-template-columns: minmax(360px, 430px) minmax(0, 1fr);
    gap: 36px;
    align-items: center;
  }
  .u1-editorial {
    display: flex;
    flex-direction: column;
    gap: 18px;
    max-width: 420px;
    /* Subtle left-aligned vertical plinth line — NO full-height divider box */
    padding-left: 20px;
    border-left: 1.5px solid var(--border-subtle);
  }
  .u1-gallery {
    display: flex;
    align-items: center;
    justify-content: center;
    /* Slight rightward offset centers dial optically on the highlight crest */
    padding-left: 6%;
  }
  .u1-rail {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    max-width: 960px; /* Keeps controls left-to-center; far-BR art stays pure! */
  }
  ```
- **Dial Scale & M5 Perch:** `scale = 1.30` (`312px` visual diameter—majestic museum centerpiece!). `M5` sits at lower-right bezel (`angle = 36°`, `size = 68px`, `dist = 102 * 1.30 + 30 = 163px`).
- **Control Parity Placement:**
  - Left Editorial Plinth: Eyebrow (`01 · HOROLOGY`) → `Time in flow.` (`48px`) → Presets (`25m / 90m / 5m / Custom`) → `ACTIVE FOCUS` glass bar → Intention Pill → `MorphSprintButton` CTA.
  - Bottom-Left Quiet Rail (`max-width: 960px`, opaque smoked/porcelain pills): `Auto-Loop`, `Soundscape` (fixed `min-width: 172px`, opens upward), `Shield`, `Complete Day`, `Mini-HUD`.
- **Standby → Running Choreography:** Left editorial plinth softens gently (`opacity: 0.72`) and presets slide-fade inactive (`opacity: 0.35`); dial subtly swells `1.30 → 1.35` (`transform`, `560ms`); rail recedes to `opacity: 0.55` (full `1.0` on `:hover`).
- **Why It Beats `F2` / `F4` / `F5`:** Larger gallery dial (`312px` vs `283px`), cleaner museum plinth framing, capped bottom rail stops BR controls from stepping onto delicate silk/gold endings.

---

### `U2` · Adaptive Focus Theater
> *Philosophy:* **Two apps in one seamless breath.** Standby is a richly organized, inviting editorial setup desk. Clicking `Start Sprint` gently dims peripheral chrome down to `14%`, slides the chronometer to sovereign center-stage, and turns the window into an unbreakable dark-room sanctuary.

- **Best Paired Backgrounds:** ALL 5 (`nb_nocturne_silk`, `nb_observatory_dusk`, `nb_laminar_ink`, `nb_kintsugi_obsidian`, `day`)
- **Desktop CSS Grid Math (`1440×900`):**
  ```css
  .u2-stage {
    position: relative;
    flex: 1;
    min-height: 0;
  }
  .u2-setup-col {
    position: absolute;
    left: 48px;
    top: 50%;
    width: min(440px, 34vw);
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 18px;
    transition: opacity 480ms ease, transform 560ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .u2-dial-anchor {
    position: absolute;
    left: 69%;
    top: 48%;
    transform: translate(-50%, -50%) scale(1.22);
    transition: left 620ms cubic-bezier(0.22, 1, 0.36, 1),
                transform 620ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .u2-flow-ribbon {
    position: absolute;
    left: 50%;
    bottom: 28px;
    transform: translate(-50%, 14px);
    opacity: 0;
    pointer-events: none;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 8px 10px 8px 20px;
    border-radius: 999px;
    background: var(--surface-elevated);
    border: 1px solid var(--border-input);
    transition: opacity 420ms ease, transform 520ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* RUNNING STATE */
  .u2-stage.is-running .u2-setup-col {
    opacity: 0.08;
    transform: translateY(-50%) translateX(-28px) scale(0.96);
    pointer-events: none;
  }
  .u2-stage.is-running .u2-dial-anchor {
    left: 50%;
    transform: translate(-50%, -54%) scale(1.38);
  }
  .u2-stage.is-running .u2-flow-ribbon {
    opacity: 1;
    transform: translate(-50%, 0);
    pointer-events: auto;
  }
  ```
- **Dial Scale & M5 Perch:** Standby `scale = 1.22` (`293px`) → Running `scale = 1.38` (`331px` sovereign centerpiece!). `M5` rides cleanly beside the dial container (`66px`), staying nestled through the entire glide with zero clipping.
- **Control Parity Placement:**
  - **Standby:** Full `F2`-inspired calm left setup column (Title `46px`, Presets, `ACTIVE FOCUS`, Intention Pill, `Start Sprint`) + full grounded bottom utility dock (`Auto-Loop`, fixed-width `Soundscape` opening upward, `Shield`, `Complete Day`, `Mini-HUD`).
  - **Running:** Setup column dissolves to `8%`; bottom dock softens to `opacity: 0.32` (`1.0` on `:hover` so sound/HUD/shield stay 1 click away!). A slim floating center ribbon rises underneath the dial showing `◆ Objective Name` + `Finish Early` pill.
- **Why It Beats `F2` / `F9`:** Gives you **100% of `F2`'s effortless setup ergonomics** while unlocking a *true* cinematic deep-work mode when active—eliminating the #1 flaw of static layouts (unused setup clutter staring back at you for 90 minutes).

---

### `U3` · Horizon Sky & Grounded Instrument Dock
> *Philosophy:* **Upgraded `F6` perfected.** Dedicate the upper **76%** of the screen to pure, uninterrupted 4K artwork + oversized dial + `M5` desk companion—zero headline noise, zero floating boxes—anchored by a **single razor-sleek floating hardware dock** along the bottom edge (Teenage Engineering × Swiss Horology).

- **Best Paired Backgrounds:** `nb_observatory_dusk` *(painted floor sync!)*, `nb_laminar_ink` *(silver wave beneath dial!)*, `laminar_flow`, `zen_sand`, `nb_kintsugi_obsidian`
- **Desktop CSS Grid Math (`1440×900`):**
  ```css
  .u3-root {
    display: grid;
    grid-template-rows: minmax(0, 1fr) auto;
    padding: 20px 28px 20px;
    gap: 0;
  }
  .u3-sky {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    min-height: 0;
  }
  .u3-whisper-head {
    position: absolute;
    top: 12px;
    left: 16px;
    font-family: var(--font-editorial);
    font-size: 22px;
    opacity: 0.72;
  }
  .u3-dock {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    padding: 12px 18px;
    border-radius: 20px;
    background: var(--surface-elevated); /* Opaque semantic card — zero washout on Laminar! */
    border: 1px solid var(--border-input);
    box-shadow: var(--shadow-card);
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas:
      "obj presets cta"
      "tools tools tools";
    gap: 10px 18px;
    align-items: center;
  }
  .u3-dock-tools {
    grid-area: tools;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 10px;
    border-top: 1px solid var(--border-divider);
  }
  ```
- **Dial Scale & M5 Perch:** Standby `scale = 1.28` (`307px`) → Running `scale = 1.38` (`331px`) centered cleanly in the upper 76%–86% sky! `M5` rests at `4:30` o'clock near the dial base (`72px`), reading like a calm porcelain desk companion on the horizon sill.
- **Control Parity Placement (Zero Shift Guarantee):**
  - Dock Row 1: `◆ ACTIVE FOCUS` frameless inline input (`1fr`) · Duration Presets (`25m / 90m / 5m / Custom`) · `MorphSprintButton` CTA (`auto`).
  - Dock Row 2 (`u3-dock-tools`): Left cluster: `Auto-Loop`, `Soundscape` (fixed `width: 176px`, opens **upward** above dock!), `Shield`. Right cluster: `Complete Day`, `Mini-HUD`.
- **Standby → Running Choreography:** On `Start Sprint`, `u3-whisper-head` dims to `0.25`, `u3-dock-tools` collapses smoothly via `opacity` + subtle height restraint (or dims quietly to a **single compact 52px bar** showing Objective + Sound indicator + `Finish Early`, expanding back on hover!), letting the living sky swell from `76% → 86%`.
- **Zero Layout Shift:** Fixed `width: 176px` on the Soundscape pill guarantees literally **`0.0px` delta** across 0, 1, 2, or 3 active sounds, and the opaque `--surface-elevated` dock completely eliminates silver/gold ridge bleed-through!

---

### `U4` · Shakkei Atelier Portal
> *Philosophy:* **Highest-craft graduate of Board 10 `F11` (Shakkei / "borrowed scenery").** Architectural Kyoto window framing: a refined translucent-free **left Atelier spine** holds title, intention, cadence, and CTA like a bookbinder's margin, separated cleanly by a razor hairline from a vast open **aperture window** where the dial floats directly over the 4K art with a delicate **horizontal brass horizon sill** along the lower edge.

- **Best Paired Backgrounds:** `nb_kintsugi_obsidian`, `nb_nocturne_silk`, `day`, `nb_observatory_dusk`
- **Desktop CSS Grid Math (`1440×900`):**
  ```css
  .u4-root {
    position: relative;
    display: grid;
    grid-template-columns: 312px minmax(0, 1fr);
    height: 100%;
    transition: grid-template-columns 580ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  /* NOTE: avoid animating grid-template-columns on weak GPUs if choppy;
     prefer fixed 312px flex/transform drawer or keep crisp 2-step opacity reveal! */
  .u4-spine {
    width: 312px;
    height: 100%;
    padding: 32px 26px 22px;
    background: var(--surface-panel); /* Opaque-enough smoked/porcelain glass, 0 blur */
    border-right: 1px solid var(--border-hairline);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    z-index: 2;
  }
  .u4-aperture {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .u4-aperture-sky {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .u4-sill {
    height: 52px;
    padding: 0 32px;
    border-top: 1px solid var(--border-card-soft);
    background: var(--surface-panel);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  ```
- **Dial Scale & M5 Perch:** Standby `scale = 1.24` (`298px`) → Running `scale = 1.34` (`322px`) centered inside the open borrowed-scenery window. `M5` sits right on the **aperture sill ledge** at lower-right (`bottom: 48px; right: 56px; size: 74px`), peeking organically into the framed view!
- **Control Parity Placement (Zero Missing Controls):**
  - **Left Atelier Spine (`312px`):** Top: `01 · SHAKKEI ATELIER` micro-index + `Time in flow.` (`34px`). Middle: `ACTIVE FOCUS` stacked glass card + Intention Pill + compact `2×2` Presets grid (`25m`, `90m`, `5m`, `Custom`). Bottom: Full-width `MorphSprintButton` CTA + tiny subtle `Complete Day` text action.
  - **Right Aperture Sill (`52px`, grounded right below the sill hairline):** `Auto-Loop` · `Soundscape` (fixed `width: 176px`, opens **upward** cleanly inside window!) · `Shield` · `Mini-HUD`. (Full 100% control parity with zero clutter inside the open art window!)
- **Standby → Running Choreography:** On `Start Sprint`, the spine contents soften cleanly (`opacity: 0.28`, full `1.0` on `:hover`), translating slightly left via pure GPU `transform` inside the sleek frame (`312px → 76px` collapsed bookmark rail with vertical rotated objective tag in Board 11 showcase, or clean `opacity`-dimmed hairline drawer in production for zero reflow cost!). Dial expands `1.24 → 1.34` over the unbroken silk/kintsugi/sunbeam aperture.
- **Why It Beats `F11` (Board 10) & `F7`:** Board 10 `F11` omitted `Soundscape`, `Shield`, `Auto-Loop`, `Mini-HUD`, and `Complete Day`; **`U4` preserves 100% control parity** along the quiet architectural sill while elevating framing craft far above `F7`'s rigid spreadsheet columns.

---

### Quick Side-by-Side Comparison (`U1–U4`)

| Dimension | `U1` Horological Gallery | `U2` Adaptive Focus Theater | `U3` Horizon Sky & Dock | `U4` Shakkei Atelier Portal |
|---|---|---|---|---|
| **Visual Metaphor** | Fine-art painting + watch plinth | Cinema rack-focus room | Hardware console + open sky | Kyoto window / borrowed scenery |
| **Dial Size (Standby → Run)** | `312px → 324px` | `293px → 331px` | `307px → 331px` | `298px → 322px` |
| **Standby ↔ Running Drama** | Subtle (`opacity` soften) | **Maximum** (re-centers + dims to `8%`) | High (dock trims + sky swells `76→86%`) | High (spine folds → open aperture) |
| **Open Canvas Visibility** | ~65% right side | ~62% Standby / **~88% Running** | **~76% Standby / ~86% Running** | ~72% framed aperture |
| **Control Shift on 3 Sounds** | `0.0px` (fixed `172px`) | `0.0px` (fixed `172px`) | `0.0px` (fixed `176px`) | `0.0px` (fixed `176px`) |
| **Best Paired Canvas** | `NB-1` / `Day` / `NB-4` | Universal (all 5!) | `NB-4` / `NB-2` / `Zen Sand` | `NB-3` / `NB-1` / `Day` |
| **Zero-Idle-CPU / Zero Live Blur** | ✅ Yes | ✅ Yes | ✅ Yes | ✅ Yes |
