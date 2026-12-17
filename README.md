# Chrome AI Remover

A Chrome extension that hides the left sidebar on Google Search
(google.com and google.co.jp). The sidebar has the "Open sidebar",
"New thread" and "Settings" buttons.

## Install

1. Download this repository as a ZIP (Code > Download ZIP) and unzip it.
2. Open `chrome://extensions` in Chrome.
3. Turn on "Developer mode" in the top right corner.
4. Click "Load unpacked" and select the unzipped folder.
5. Reload the Google Search page.

## Development

The source is written in TypeScript (`src/content.ts`).
`content.js` is built from it, so do not edit `content.js` directly.

```sh
npm install
npm run build   # or: npm run watch
```

## Limitations

This extension cannot remove the AI icon in Chrome's address bar.
The address bar is part of the browser itself, and extensions cannot change it.
