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
- `assets/blaze.webp` — Blaze, red fire brawler
- `assets/bones.webp` — Bones, blue-and-gold skeleton knight
- `assets/grim.webp` — Grim, green goblin rogue
- `assets/crow.webp` — Crow, purple arcane bird-mage
- `assets/imp.webp` — high-detail red imp melee enemy
- `assets/fly-imp.svg` — winged flying imp for later waves
- `assets/arena-greenfield.svg` — layered Greenfield fantasy arena background
- `README.md` — these instructions
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing

## Version 0.10 combat overhaul

- Replaced the older flying-enemy SVG with a matching transparent WebP sprite.
- Flying imps now hover at a clear height, orbit with independent phase offsets, and dive at the hero before recovering. They no longer hover directly over the player or use the same ground-chase behavior.
- Enemy waves spawn from alternating sides with staggered lanes and entry delays to reduce sprite stacking.
- Attacks now have wind-up, active, and recovery phases. Melee heroes perform a short forward lunge before impact.
- Bones, Blaze and Grim use distinct slash, fire-burst and claw-strike effects. Crow launches a visible tracking arcane projectile.
- Hits now trigger knockback, enemy hit reactions, impact particles and floating damage numbers.
- Offline cache version 15 precaches the redesigned flying enemy art.

## Version 0.9 battlefield polish

- Replaced the old ground-imp SVG with a detailed transparent WebP enemy sprite that matches the playable heroes' illustration finish.
- Ground imps now spawn and pursue the player only within the grassy arena's floor lane; flying imps retain a separate aerial lane.
- Player movement is constrained to the playable floor depth band, so the joystick no longer moves the hero into the sky or below the platform.
- Grounded characters receive soft contact shadows and subtle depth scaling.
- Characters are depth-sorted by their arena Y position so units nearer the viewer correctly render in front.
- Added a short forward lunge and idle breathing to make attacks and waiting states read more clearly.
- Fixed the wave counter grammar so one remaining enemy displays “1 ENEMY”.
- Offline cache version 14 precaches the new imp artwork.

## Version 0.8 canonical hero artwork

- Each playable hero now has exactly one production artwork file: `blaze.webp`, `bones.webp`, `grim.webp`, and `crow.webp`.
- The same canonical WebP is used by the home screen, hero collection, selected-hero showcase, upgrade screen, and Canvas battle renderer.
- Removed the duplicate `*-art.webp` files and the older hero-specific SVGs. Enemy and arena SVGs remain separate because they are not playable-hero artwork.
- Replaced the malformed Bones raster with a clean transparent blue-and-gold skeleton-knight illustration.
- Removed fallback switching between competing hero files; the service worker now precaches only the four canonical hero assets.
- Offline cache version 12 forces mobile browsers to request the consolidated files.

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
