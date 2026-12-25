# PixWorx — Free Image Processing Tools

A static site that bundles a few browser-based image tools behind one clean interface.

## Tools
- Format converter — change an image from one format to another
- Image enhancer — improve an image in the browser
- Images to PDF — combine images into a single PDF

## What else is in it
- Arabic and English interface with a language switch
- Dark/light theme toggle
- Privacy policy and terms pages
- `ads.txt` for ad network verification

## Stack
- HTML5, CSS3, vanilla JavaScript
- Everything runs in the browser; no server and no build step

## Run it
Serve the folder and open `pixworx/index.html`:

```
cd pixworx
python3 -m http.server 8000
```

## Structure
- `pixworx/index.html` — landing page
- `pixworx/tools/` — one page per tool
- `pixworx/js/tools/` — the logic for each tool
- `pixworx/js/` — theme, i18n, animations, upload handling
- `pixworx/css/main.css` — site styling
