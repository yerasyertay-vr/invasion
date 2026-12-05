# INVASION: Beyond the Walls — Official Website

Static website for **INVASION: Beyond the Walls** (DiErG) — Mixed Reality action for Meta Quest 3 and Quest 3S.
Target URL: **https://yerasyertay-vr.github.io/invasion/**

Plain HTML, CSS and JavaScript. No build step, backend, database, analytics, cookies or third-party scripts. Fonts are self-hosted.

## Folder contents

```
InvasionOfficialWebsite/
├─ index.html              the whole page (SEO, Open Graph, JSON-LD)
├─ favicon.ico             from the game's App_Icon.png
├─ robots.txt, sitemap.xml
├─ .nojekyll               tells GitHub Pages to serve files as they are
├─ README.md               this file
└─ assets/
   ├─ css/style.css
   ├─ js/main.js           menu, trailer player, gallery lightbox, scroll reveals
   ├─ fonts/               Orbitron, Rajdhani, Inter (SIL Open Font License, licences included)
   ├─ img/                 optimized WebP copies of the approved marketing art and screenshots
   └─ video/invasion-trailer.mp4   web copy of the final trailer (about 43 MB)
```

### Where the assets came from (copies only; originals were not changed)

| Website file | Original |
|---|---|
| `img/hero-*.webp` | `Marketing\MetaStore\Cover_C_NoText.png` |
| `img/logo.webp` | `Marketing\MetaStore\Game_Logo.png` |
| `img/icon-*.png`, `favicon.ico` | `Marketing\MetaStore\App_Icon.png` |
| `img/trailer-cover-*.webp` | `Marketing\MetaStore\TrailerCover\Trailer_Cover.png` |
| `img/art-room.webp` | `Marketing\MetaStore\Universal_Basic_Asset_Final.png` |
| `img/art-invasion.webp` | `Marketing\MetaStore\Cover_B_NoText.png` |
| `img/art-arsenal.webp` | `Marketing\MetaStore\Cover_A_NoText.png` |
| `img/og-image.jpg` | `Marketing\MetaStore\Cover_C_BeyondTheWalls.png` (cropped to 1200×630) |
| `img/shot-1…5*.webp` | `E:\UnrealEngineVRGameAssets\GameScreens\1000000055 / 090 / 124 / 148 / 151.jpg` |
| `video/invasion-trailer.mp4` | `Marketing\MetaStore\Trailer_Premium_Final\INVASION_Official_Premium_Trailer.mp4` |

The original trailer is 152 MB, over GitHub's 100 MB file limit. The web copy is re-encoded (H.264 High, 1920×1080, 30 fps, about 5 Mb/s, AAC 160 kb/s, fast start). It is 69.9 s long and about 43 MB, under GitHub's 50 MB warning size.

## Preview locally

The page uses only relative paths. Serve the folder with a small local web server; opening `index.html` by double-click mostly works too, but a server matches GitHub Pages exactly.

**Windows (PowerShell), with Python installed:**
```powershell
cd E:\InvasionOfficialWebsite
python -m http.server 8080
```
Then open http://localhost:8080/ in your browser. Press `Ctrl+C` to stop.

**Or with Node.js:**
```powershell
cd E:\InvasionOfficialWebsite
npx serve -l 8080
```

## Deploy to GitHub Pages

The site must end up at `https://yerasyertay-vr.github.io/invasion/`, so the repository must be named exactly **`invasion`** under the **`yerasyertay-vr`** account. This is a new repository. It does not touch `invasion-privacy-policy` or the game repository.

### Option A — GitHub website (no command line)

1. Sign in to GitHub as **yerasyertay-vr**.
2. Open https://github.com/new
   - Repository name: `invasion`
   - Visibility: **Public** (GitHub Pages on a free account needs a public repository)
   - Do **not** add a README, .gitignore or licence.
   - Click **Create repository**.
3. On the new empty repository page click **uploading an existing file**.
4. In File Explorer open `E:\InvasionOfficialWebsite`, select **everything inside it** (`index.html`, `favicon.ico`, `robots.txt`, `sitemap.xml`, `README.md` and the `assets` folder) and drag it into the browser.
   - `.nojekyll` is hidden in Explorer. Show it with **View → Show → Hidden items**, or skip it; the site works without it.
   - Wait until every file, including the 43 MB trailer, has finished uploading.
5. Commit message: `Initial website`. Click **Commit changes**.
6. Go to **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/(root)**. Click **Save**.
7. Wait 1–3 minutes, refresh the Pages settings page and open **https://yerasyertay-vr.github.io/invasion/**.

### Option B — Git command line

```powershell
cd E:\InvasionOfficialWebsite
git init
git add .
git commit -m "Initial website"
git branch -M main
git remote add origin https://github.com/yerasyertay-vr/invasion.git
git push -u origin main
```
(Create the empty `invasion` repository on GitHub first, as in step 2 above.) Then enable Pages as in step 6.

### After deployment, check

- https://yerasyertay-vr.github.io/invasion/ loads with images, logo and favicon.
- The trailer plays (click **Watch Trailer**).
- **Privacy Policy** opens https://yerasyertay-vr.github.io/invasion-privacy-policy/.
- **Contact** opens your mail app addressed to yerasyertay@gmail.com.
- Enter `https://yerasyertay-vr.github.io/invasion/` as the website URL in the Meta Developer Dashboard (VRC.Publishing.1).

## Updating the site later

- **Store link and price:** the game is live on the Meta Horizon Store (released 2026-12-05). The store URL appears in `index.html` (nav, hero, Platform section, footer and the JSON-LD `offers` block). If the price changes, search `index.html` for `9.99`.
- **Text:** edit `index.html` and upload the changed file.
- **Images:** keep the same file names in `assets/img/` so no HTML changes are needed.
