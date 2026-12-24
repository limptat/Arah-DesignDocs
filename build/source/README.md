ARAH is ASH's road navigation platform: route planning and turn-by-turn navigation with live traffic, every trip followed on one map, and arrival times people can trust. It is built for the driver, the dispatcher, the fleet manager and viewers who follow trips. The name comes from the Malay word for "direction". Tagline: **Every turn, made clear**. The visual direction is *the city at night*: a street map seen from above, quiet and exact, with the route in Electric Cyan and a solid navigation arrow driving it. Personality: clear, precise, calm, dependable, quick. The product opens in light, for daylight and printed trip sheets, with a dark mode for driving at night. Write the name in capitals, **ARAH**, as the wordmark does, and don't add “AI”. ARAH is an ASH product and shares its component classes and token roles with Smart GeoRisk and AIROV.

Developers: the **For developers** section has every token as copy-ready Tailwind, CSS, TypeScript and DTCG JSON.

## Colour

- Light mode is the default; dark mode is for driving at night. Both use the same tokens, swapped under `data-color-mode` on `<html>`; never write a separate light or dark colour into a component.
- Token names describe a **role**, not a hue: `color-ice` is the text colour (near-white in dark mode, deep navy in light), `color-abyss` is the page (night-map navy in dark, a cool paper map in light).
- Grounds, from back to front: `color-abyss` page → `color-trench` panels and dialogs → `color-hull` menus, toasts and raised controls.
- Text is `color-ice`. Secondary text is `color-ice` at reduced opacity: 70% for supporting lines, 60–65% for paragraphs, 50–55% for metadata. In light mode, use 72% or more for anything under 24px so it stays at least 4.5:1.
- Hairlines and tints are `color-ice` at low opacity, never a grey: 7% panel borders, 8–10% control borders, 14% field borders; 3–6% fills on quiet buttons, 10% when pressed.
- One primary action per view, in `color-sea` with a white label.
- The logo's two colours are the brand: **Sea Blue** (`color-sea`, the up chevron and the wordmark) and **Electric Cyan** (`color-electric`, the down chevron).
- `color-electric` is for focus, selection, signal and the route on a map: its line and the arrow driving it. The destination is a location pin in `color-electric` with the ARAH symbol inside it.
- **System colours are not brand colours.** Status uses only the four system colours: `color-ok` (green: done, valid, approved), `color-warn` (amber: needs attention, waiting), `color-alert` (red: blocked, missing, errors, destructive) and `color-info` (indigo: information, in review), plus grey for not started and a hatched fill for unknown. The brand colours (Signature Blue, Sea Blue, Electric Cyan, Aqua Teal) never show a status.
- Solid state marks (`.state-done`, `.state-attention`, `.state-blocked`) use the brighter `color-*-mark` fills with a `color-on-mark` icon; the amber mark always takes an ink icon, never white.
- **On the login page's city** streets are `color-ice` hairlines at low opacity, the expressway and bridges brighter, water `color-sea` at low opacity, and labels carry a halo in the page colour. Traffic is small lights in the line colour.
- **On the live map** (platform's `home.html`) the route is always the brightest line. It runs from `color-sea` at the start to `color-electric` at the destination, the two chevrons of the logo (by day from `color-signature` to `color-sea`). The ground is night-map navy, streets are slate blue and get brighter with the size of the road, parks a deep green, and buildings stay close to the ground colour. The colours are in `PALETTE` in platform's `map.js`, one set each for night, day and satellite. With a Google Maps key the page runs on Google Maps instead, in Google's own day and night colours; the route, the pins and the arrow stay ARAH's.
- **Traffic is a status**, so it uses the system colours: `color-ok` clear, `color-warn` slow, `color-alert` jammed, always with the words beside it off the map.
- **Kinds of places** (petrol, food, parking, EV charging …) have colours of their own to tell them apart on the map. They always come with their icon, and never stand for a status.
- **While driving**, the next turn is the largest thing on the screen, on `color-signature` in both modes. One message at a time comes under it, and a faster way is offered, never taken without asking.
- Status pills put the status colour on a 10% tint of itself with a 30% border (`.pill-live`, `.pill-warn`, `.pill-alert`, `.pill-info`).
- `color-signature` (ASH Signature Blue) carries the brand in large moments, such as the light rising from the street on the login page, and is the map's line colour by day. It is too dark for text in dark mode.
- Live dots in light mode are `color-ok-mark` (`#16A34A`), a brighter green than text-safe `color-ok`: they are marks, not text (3.30:1 on white).
- Tables never alternate row colours: rows are split by a hairline, and only hover and the selected row get a tint.

## Type

- Two families, the same as Smart GeoRisk and AIROV: **Archivo** (`--font-sans`) for everything, **JetBrains Mono** (`--font-mono`) for machine values: IDs, keys, coordinates (*3.1390° N, 101.6869° E*), distances and times (*8 min · 4.0 km*), and every label on a map. Both are variable fonts in `fonts/`.
- Archivo's width axis echoes the wide ARAH wordmark: set `type-display` at `font-stretch: 125%`, `type-page-title` and `type-brand-title` at 112%. Everything else stays at 100%.
- Weights: 400 for reading, 500 for labels and navigation, 600 for buttons and headings.
- Headlines tighten slightly (`-0.01em`; `-0.025em` for `type-display`) and use line height 1.25 or less.
- UI text is 14px (`type-body`); labels and pills 13px; metadata 12px. Paragraphs of explanation take line height 1.625.
- **One thing leads on every screen.** Rank what is on it before setting sizes, and use three steps:
  1. What the person came for: the next turn, the time of the chosen route, *Where to?*, and one solid Sea Blue button. The largest text on the screen, weight 600.
  2. What they compare it with: names, distances, the other routes. 14 to 17px, full-strength text.
  3. What explains it: kinds, addresses, the label over a group. 13px, `text-ice/65`.
- In a figure the number is large and its unit steps back: **18** min, **9.5** km (`.amount`, with the unit in `<small>`, never under 13px).
- A note (information that isn't an action: who does something when it isn't you, when something becomes available, a short hint) starts with **Note:** and stays in the caption size and colour (`.note`; the word *Note:* in `.note-label`, medium weight).
- Mono values are never truncated silently: wrap keys with `break-all` or truncate with a copy button next to them.
- Dates always carry the year: *22 Dec 2026, 10:40*, also in an ETA. Times are 24-hour. Durations are short and plain: *8 min*, *1 h 20 min*. Distances in km with one decimal under 100 km.

## Space, size and shape

- Everything sits on a 4px grid (the `space-*` tokens are Tailwind's steps).
- Controls share fixed heights: `size-control` 40px for buttons, fields, value boxes and tabs; `size-control-sm` 32px in dense toolbars; `size-control-lg` 48px for the one main action of a form or an empty state, and the login fields. The app header is `size-header`, 64px.
- Panels pad `space-5`; dialogs `space-6`. Pages use a `space-4` gutter on phones and `space-6` from 1024px.
- Corners grow with the size of the surface: `radius-md` small controls and tooltips, `radius-lg` buttons and fields, `radius-xl` menus, toasts and cards on the map, `radius-2xl` panels and dialogs, `radius-full` pills, toggles, avatars and dots.
- The layout works from 360px wide. The map views work on a phone too, for drivers.

## Surfaces and elevation

- In dark mode, depth comes from the three grounds and hairlines, not shadows. Panels have a 7% `color-ice` border and no shadow.
- Only floating layers cast shadows: `shadow-tip`, `shadow-menu`, `shadow-toast`, `shadow-dialog`. In light mode panels get the faint `shadow-panel`.
- The main panel does not float. On the map page it is fixed to the left edge at full height (`.deck`), with one hairline to the map and no gap, rounded corners or shadow, as AIROV's Vision page has it. The map starts beside it, never under it. A small panel icon in its header hides it, and the same icon on the map, where the panel was, brings it back; it also opens by itself when something needs it. The panel's header holds the logo and that icon, nothing else: the account is the person's initials in a round button in the top right corner of the map (`.account-button`), without a name, which is in the menu. Only on a phone do its parts lie over the map.
- Mode (light and dark) is for panels and controls. The map has a look of its own, day, night or satellite, picked in **Map layers** only. Neither changes the other. Pins and labels drawn on the map take the map's colours (`data-map-tone`), so they stay readable in every pairing.
- What floats over the live map is solid `color-trench` with a 9% border and `shadow-xl` (`.float`), so text never sits on streets. Small notes on the map, such as the scale, are `color-trench` at 85%. The example map of Cyberjaya is OpenStreetMap data, so its credit, *© OpenStreetMap* (`.map-credit`), stays in view on every screen that shows it, on phones and while driving too.
- Dialogs dim the page with `color-abyss` at 72% and a 4px blur (light mode: deep navy at 32%).
- Toasts and the sticky header are slightly translucent (`color-hull` at 95%, `color-abyss` at 85%) with a backdrop blur.

## States

- **Focus**: every interactive element shows a solid 2px `color-electric` outline with a 2px offset on keyboard focus (`:focus-visible`). Fields show focus with a `color-electric` border and a 4px ring at 15%.
- **Hover**: raise the fill or text one step (`color-ice` 6% → 10% fill; 60% → 100% text). Primary buttons go to `#0A78F2` on hover and `#0560C9` when pressed.
- **Current / selected**: full-strength text plus a 2px underline, `color-electric` in dark mode and `color-sea` in light (`.nav-link`, `.tab`). A selected card (a demo seat) gets a `color-electric` border and a Sea Blue tint.
- **Disabled**: 50% opacity and a not-allowed cursor. A disabled button shows no tooltip.
- **Invalid**: `color-alert` border and ring, with the message in words below the field. A wrong password shows one message above the form and clears the password.
- **On / off**: `.toggle` turns `color-ok` with the knob on the right.
- **Planned, then done**: a trip that is planned but not started says so in words (*Planned*); one that has arrived gets a `color-ok` tick and when (*Arrived 10:38*).

## Logo

- Use the files on this page; never redraw or recolour them yourself. On white and light grounds use the colour logo `arah-logo` (the up chevron in Sea Blue and the down chevron in Electric Cyan, beside *ARAH* in Sea Blue); on Signature Blue and dark grounds the reversed one, `arah-logo-reversed` (the up chevron and the wordmark in near-white, the down chevron in Electric Cyan).
- The two chevrons read as a route that turns, up then down: direction, which is what the name means. The arrow that drives a route on a map is solid, with the chevron's notch, and lies on the road.
- Use the one-colour logos only where colour isn't possible: `arah-logo-black` on light grounds, `arah-logo-white` on dark grounds and photos.
- For app icons, profile pictures and avatars, use the `arah-icon` files: the symbol alone on a transparent square, in colour, reversed, black or white. Don't add a circle or rounded corners; the app store, the OS or the avatar slot applies its own shape.
- Every file comes as SVG (for screens and code) and PNG (for documents, slides and places that don't take SVG).
- The logo is one line, the symbol beside the wordmark: 48px tall on the login page (40px on phones). Where the full logo won't fit, show the symbol alone (`arah-symbol-reversed.svg` dark, `arah-symbol.svg` light).
- Swap logos with the mode by placing both and toggling with `.logo-for-dark` / `.logo-for-light`.
- `favicon.svg` is the colour symbol on a transparent square, for browser tabs.

## Iconography

- Line icons on a 24px grid, 2px stroke, round caps and joins, no fill, drawn inline as SVG with `stroke="currentColor"` so they take the text colour. They come from Lucide (lucide.dev, ISC License): take any new icon from Lucide, so it matches.
- Default size 16px (`size-4`) beside 13–14px text, 18–20px in large buttons. A confirmation tick uses a 2.5px stroke.
- A solid glyph only where a shape must read at a glance: the play triangle in "Check route".
- Icon-only buttons always have an `aria-label` and a tooltip with the same words (`data-tip`).
- The four seats have their own icons: navigation (driver), route (dispatcher), truck (fleet manager) and eye (viewer). *Explore the demo* uses the compass.
