# Pocket Legends: Arena Clash

A lightweight, single-player 2D fantasy arena game prototype for mobile browsers. Built with HTML, CSS and JavaScript; no build step or paid game engine is required.

## Play locally

Open `index.html` in a modern browser. For the best experience, use landscape orientation. On desktop, use the on-screen controls or WASD/arrow keys and Space to attack.

## Publish with GitHub Pages

1. Sign in to GitHub and create a **new public repository** named `pocket-legends-arena-clash` (or another name you prefer).
2. Keep the repository empty when creating it (do not add a README, license or `.gitignore` because this package already contains a README).
3. On the new repository page, choose **Add file → Upload files**.
4. Extract this ZIP on your computer, open the `pocket-legends-github` folder, and upload the **contents** of that folder. Make sure `index.html` is at the repository's top level, not inside another folder.
5. Commit the uploaded files to the `main` branch.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**.
8. Select branch **main**, folder **/(root)**, then click **Save**.
9. Wait for the Pages deployment to finish. Your game URL will normally be:
   `https://YOUR-GITHUB-USERNAME.github.io/pocket-legends-arena-clash/`
10. Open that HTTPS URL in Chrome on Android. Use Chrome's menu → **Install app** or **Add to Home screen** if offered.

If you choose a different repository name, replace `pocket-legends-arena-clash` in the URL with that repository name.

## Included files

- `index.html` — game, character cards, and Canvas battle rendering
- `manifest.json` — installable web app metadata (landscape orientation)
- `sw.js` — versioned offline cache, including character artwork
- `icon.svg` — app icon
- `assets/blaze.svg` — Blaze, red fire imp brawler
- `assets/bones.svg` — Bones, blue-armored skeleton swordsman
- `assets/grim.svg` — Grim, green goblin rogue
- `assets/crow.svg` — Crow, purple hooded bird-mage
- `assets/imp.svg` — red imp melee enemy
- `assets/fly-imp.svg` — winged flying imp for later waves
- `assets/arena-greenfield.svg` — layered Greenfield fantasy arena background
- `README.md` — these instructions
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing

## Version 0.7 high-detail hero artwork

- Four 192 × 192 transparent WebP hero illustrations are now used in the live game: Blaze, Bones, Grim and Crow.
- Hero images are loaded by the menu, collection cards, selected-hero showcase and Canvas battle renderer.
- SVG fallbacks remain available for browsers that cannot load the WebP files.
- Offline cache version 11 includes all four artwork files.

## Advanced hero artwork — high-detail assets

- Four transparent WebP illustrations are used for hero cards, the selected-hero portrait, home showcase and Canvas battle rendering: `blaze-art.webp`, `bones-art.webp`, `grim-art.webp`, and `crow-art.webp`.
- Each WebP has a same-name SVG fallback if the browser cannot load the raster asset.
- The service worker precaches the high-detail WebP files for offline play.

## Version 0.6 hero showcase

- Hero Collection cards display larger artwork with rarity-specific card treatments.
- A selected-hero detail panel displays role, description, health, attack, speed, level and signature ability.
- The Home screen uses a second hero portrait instead of the old skull emoji.
- In-battle character drawings are scaled up for better visibility.
- The service worker cache version is refreshed so mobile browsers request the new UI.

## Version 0.5 advanced hero artwork

- Blaze has a more elaborate fire-imp design with flame crest, heavy gauntlets, gold armour and scarf.
- Bones has a blue-and-gold knight design with a royal cape, plated shoulders and sword.
- Grim has a green goblin rogue design with red headband, leather straps, twin daggers and bracers.
- Crow has a purple arcane bird-mage design with feathered cloak, beaked mask, gold trim, potion and magic staff.
- The existing SVG paths remain unchanged, so the current hero collection, menu, upgrade and Canvas rendering continue to load the new art using the same filenames.

## Version 0.4 animation update

- Heroes and enemies use Canvas-driven idle, run, attack, hit and defeat motion states.
- Each hero has a distinct attack effect: Blaze fire burst, Bones sword arc, Grim claw slashes, and Crow magic pulse.
- Defeated enemies briefly play a knockout pose before removal.
- Later waves introduce faster flying imps.
- The Greenfield arena uses a detailed SVG landscape background.
- The service worker precaches the new art and background for offline play.

## Notes

- GitHub Pages serves the game over HTTPS, which is required for service workers and PWA installation.
- The game stores progress in the browser's local storage on that device/browser. Clearing site data can erase progress.
- This is a web/PWA prototype, not a signed Android APK.
- The current prototype has one playable arena with three enemy waves. Other arena progression is not fully implemented yet.
