# NotSoStockFish — GitHub Pages edition

This version is prepared for free static hosting on GitHub Pages. It does **not** need Replit, a Node.js server running in production, or a paid hosting plan.

## Deploy from a tablet

1. Download and extract `not_sostockfish_github_pages.zip`.
2. Sign in to GitHub and create a **public** repository named `not-sostockfish`.
3. Open the repository and choose **Add file → Upload files**.
4. Upload the project contents, including the `.github` folder. Make sure `index.html` is inside `public/`.
5. Commit the uploaded files to the `main` branch.
6. Open the repository's **Settings → Pages**.
7. Under **Build and deployment → Source**, choose **GitHub Actions**.
8. Open the **Actions** tab and wait for **Deploy NotSoStockFish to GitHub Pages** to finish successfully.
9. Open the website URL shown in the deployment details.

The first deployment downloads and packages the engine files. The page itself is static; GitHub Actions copies the official npm package files into the published site.

## What's included at build time

- `chess.js` 0.10.3
- Stockfish.js 19.0.2 Lite single-threaded worker
- The matching Stockfish 19.0.2 WebAssembly file
- The Stockfish GPL-3.0 license text

The Stockfish worker and WASM file are placed in the same `engine/` directory. The site uses relative asset paths so it works at GitHub Pages project URLs such as `https://USERNAME.github.io/not-sostockfish/`.

## Important

- The repository must be public for GitHub Free Pages hosting.
- The engine runs on the device in Chrome. GitHub Pages only hosts the files.
- The first visit downloads about 1.8 MB of Stockfish engine assets; the browser can cache them for later visits.
- The Stockfish 19 Lite build is single-threaded. Its Threads setting is not adjustable, but it runs without special cross-origin isolation headers.
- Stockfish.js is GPL-3.0; its license is included in the published site at `engine/Stockfish-Copying.txt`.

## Local preview

Requires Node.js 20 or newer:

```bash
npm install
node build.js
```

Serve the `dist/` folder using any static web server. Do not open `index.html` directly from Downloads.
