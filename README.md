# The Reach — website

One-page site for The Reach (nails, hair, make-up & lashes, Cape Town).
Built with `build.py` from `config.json` + `components/`. GitHub Pages serves
the static files — it does **not** run `build.py`.

## Edit the site
1. Open `studio.html` (kept locally, NOT in this repo).
2. Edit, then **Download config** and replace `config.json` here.
3. Run the build: `python3 build.py` (or double-click `build.bat` / `build.command`).
4. Commit + push. Pages redeploys automatically.

## Push to GitHub Pages
1. New repo → push everything in this folder.
2. Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
3. Open the live URL on phone + desktop and test: slider, filters,
   every card pop-up, add-ons maths, WhatsApp buttons, theme toggle, quote flow.

## Still to fill in (before going properly live)
- Facebook link: `config.json` → `links.facebook` (still YOUR-FACEBOOK-PAGE).
- Price-list PDF + gallery Drive links (still YOUR-… placeholders).
- Brand tagline + hero taglines 2–5 are template text — replace with real copy.
- Prices missing for: Installs & Styling, Soft Glam Make-up, Braids & Protective Styles.
- Deposits/banking are off; if you take deposits, fill in `booking` + `banking`.

## Files
- `index.html` — the built site (what visitors see).
- `image1.jpg`–`image5.jpg` — hero + card photos. `og:image` uses `image1.jpg`.
- `favicon.png` — gold R on black.
- `build.py`, `config.json`, `components/`, `js/` — source; rebuild after any edit.
