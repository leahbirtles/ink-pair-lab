# Ink Pair

Check text contrast on a solid background.

Commit dates show a synthetic demo history. They do not record actual development times.

## Run locally

Open `index.html` in a modern browser. No build or network connection required.

## Using Ink Pair

Choose a preset or edit the fields. Reset restores the opening example. Copy results uses the browser clipboard when available.

Thresholds use unrounded luminance ratios for opaque sRGB colors. Large text means 18pt regular or 14pt bold and above.

## Browser checks

With Node.js and Chrome installed, run `npm install --no-save playwright-core` then `node check.mjs`. Checks cover the initial calculation, manual edits, presets, reset, labels and narrow screens.
