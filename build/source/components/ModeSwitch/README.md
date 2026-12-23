# ModeSwitch

The light/dark switch: two round icon buttons in a pill, the current mode pressed.

## When to use

In the app header (and at the top of the login panel). One per screen area; any number of switches stay in step.

## Markup

```html
<div class="mode-switch mode-switch-compact" role="group" aria-label="Colour mode">
  <button type="button" data-set-mode="light" aria-pressed="false" aria-label="Light mode" data-tip="Light mode">…sun…</button>
  <button type="button" data-set-mode="dark" aria-pressed="true" aria-label="Dark mode" data-tip="Dark mode">…moon…</button>
</div>
```

## The consumer provides

Nothing else: `js/color-mode.js` runs every switch on the page. It sets `data-color-mode` on `<html>`, saves the choice (`ash-family.colorMode`, shared by the whole ASH family), takes it along with every link, updates `aria-pressed` on every switch and the `theme-color` meta. See **Dark and light mode**.

## Look

Dark: the pressed button gets a 10% `color-ice` fill. Light: the pressed button is `color-sea` with a white icon. `mode-switch-compact` (header on phones, under 640px) hides the pressed button, leaving one button for the other mode.

## In the account menu

Google Maps and Mode sit in one group as the same kind of row: a 16px icon, the name, then the pill. Google Maps uses the same pill with a crossed-out pin (off, the demo city) and a pin (on). Leave `data-set-mode` off these two buttons, so `js/color-mode.js` doesn't run them; the page flips `aria-pressed` once the map has really changed.

```html
<div class="flex items-center gap-2.5 px-2.5 py-1.5 text-sm font-medium text-ice/80 light:text-ice/85">
  <svg class="size-4" …>…map…</svg><span class="flex-1">Google Maps</span>
  <span class="mode-switch" role="group" aria-label="Google Maps">
    <button type="button" aria-pressed="true" aria-label="Off: demo city">…map-pin-off…</button>
    <button type="button" aria-pressed="false" aria-label="On">…map-pin…</button>
  </span>
</div>
```

Use the pill only for two choices of equal standing that each have a clear icon. For a plain setting in a list, use **Switch**.
