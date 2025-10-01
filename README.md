# ReceiptScanner PWA

Client-side OCR using Tesseract.js with camera capture via getUserMedia. Works on Android and iOS Safari (requires HTTPS and a user gesture to start camera). Installable as a PWA with offline shell caching.

## Run locally
- Use any static server with HTTPS for full camera support. For quick dev you can try:
  - VS Code Live Server extension, or
  - `npx http-server web/ReceiptScannerPWA -p 8080` (note: camera may be blocked over plain http in some browsers).

## Free hosting options

### 1) GitHub Pages (free)
- Commit this folder to your repo.
- Easiest: create a `gh-pages` branch and put the PWA contents at its root.
- In GitHub → Settings → Pages: set Source to `gh-pages` branch.
- Your URL will be `https://<username>.github.io/<repo>/`.

Tip: This PWA uses relative paths, so it works under a subpath.

### 2) Netlify (free tier)
- Drag-and-drop `web/ReceiptScannerPWA` into the Netlify UI, or connect your repo.
- Build command: none.
- Publish directory: `web/ReceiptScannerPWA`.
- Netlify provides HTTPS automatically.

### 3) Cloudflare Pages (free tier)
- New Pages project → connect your repo.
- Build command: none.
- Output directory: `web/ReceiptScannerPWA`.
- HTTPS and CDN are automatic.

## iOS notes
- iOS Safari requires HTTPS and a tap to start the camera.
- Add to Home Screen for a more app-like experience.

## Files
- `index.html`: UI
- `styles.css`: styles
- `app.js`: camera + Tesseract.js OCR
- `manifest.webmanifest`: PWA manifest
- `service-worker.js`: offline cache shell

## Next steps
- Add cropping/preprocessing to improve OCR.
- Optionally add a server OCR fallback (AWS Textract/Google Vision) for speed.
- Persist results to localStorage/IndexedDB; export as CSV/JSON.
