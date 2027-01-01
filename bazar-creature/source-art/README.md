# Source art

Original, full-quality images used to build the cards. The game does not load anything from this folder: it uses the optimised files in `../img/`.

## Folders

| Folder | Content |
|---|---|
| `templates/` | Empty card frames, 1024x1536 PNG on a black background, one colour per category |
| `ghosts/` | Ciro and Massimo, levels 1-4. Ugo is a single sheet with all levels |
| `monsters/` | Franco, Pierpaolo and Tony, levels 1-4 |
| `insects/` | Maura, Andreina and Rina, levels 1-4 |
| `night/` | Mauro, Palmiro and Daniele, levels 1-4 |
| `light/` | Gennaro, Peppe and Adalberto, levels 1-4 |
| `beasts/` | Nicoletta, Colore and Tunzio, levels 1-4 |
| `plants/` | Aspasio, Mariute and Spinosa, levels 1-4 |
| `wanderers/` | Burletta, Zizabel and Lahiri, levels 1-4 |
| `shadow/` | Shadow category (idea on hold, not in the game): Giacomo, levels 1-4 |
| `logos/` | The category emblems: the full sheet and one transparent PNG each |
| `spells/` | Potion, lightning, sharp blade, stone shield, meteor, frost and phoenix feather, one picture for all levels |
| `characters/` | Guardian, healer, warlord, trainer and merchant portraits |
| `coin/` | The coin of the game: the picture as supplied, on white, and the cut out version |
| `mockups/` | Layout and colour proposals shown before building them: Plants card colours, the two Gold collection layouts (B was chosen), the three steps of the mana dots of the deck mode (the last one, `deck-mana-dots-final.png`, was chosen) |
| `ui/` | Interface art: the VS emblem shown between the two players and the stone battlefield and the wooden tavern table used as backgrounds |

| Template | Used for | Game files |
|---|---|---|
| `ghosts-blue.png` | Ghosts | `frame_g.webp`, `small_g.webp` |
| `monsters-turquoise.png` | Monsters (recoloured from the blue one) | `frame_m.webp`, `small_m.webp` |
| `plants-green.png` | Plants | `frame_v.webp`, `small_v.webp` |
| `insects-orange.png` | Insects | `frame_i.webp`, `small_i.webp` |
| `spells-characters-white.png` | Spells and characters (the three icons are covered by a plate) | `frame_w.webp`, `small_w.webp` |
| `night-purple.png` | Night creatures | `frame_n.webp`, `small_n.webp` |
| `gold.png` | Gold cards of all creatures (level 4 picture) | `frame_y.webp`, `small_y.webp` |
| `red.png` | Beasts (recoloured from the blue one) | `frame_r.webp`, `small_r.webp` |
| `yellow.png` | Light creatures (recoloured from the blue one) | `frame_l.webp`, `small_l.webp` |
| `bordeaux.png` | Wanderers (recoloured from the blue one) | `frame_b.webp`, `small_b.webp` |
| `pink.png` | Robots (recoloured from the blue one) | `frame_p.webp`, `small_p.webp` |

## Deck mode

| Original | Content | Game files |
|---|---|---|
| `templates/deck-creature.png` | Creature card of the deck mode, 832x1248, with five circles for the mana cost | `deck_pip.webp` (one circle) |
| `templates/deck-spells.png` | Silver card for spells, with a plain plate at the bottom | `deck_w.webp`, `deck_w_sm.webp` |
| `templates/deck-<category>.png`, `deck-gold.png` | The same card without circles, one colour each (made by the script) | `deck_*.webp` (640x960), `deck_*_sm.webp` (416x493, without description and level plate) |
| `ui/deck-back.png` | Card back | `deck_back.webp` (624x964) |

`python3 build_deck.py` rebuilds all of them, plus `fx_potion.webp` (the potion of the effect, without background) (needs `opencv-python` and `numpy`).

## How the game files are built

- `frame_*.webp` (640x960): the template with everything outside the card border made transparent.
- `small_c.webp` (488x452): the character frame without the bottom plate, for the selection screen.
- `small_*.webp` (488x540): three horizontal strips of the 1024x1536 frame, stacked, all from x 24 to 1000: rows 24-44, 150-985 and 1290-1514.
- `<name>_<level>.webp` (464x456): the creature cut out of its black background, then placed where the art window of the card is. That window is the area x 90-934, y 160-990 of the 1024x1536 frame. The creature is centred at x 512, y 578 and fits in 800x800. The four levels of a creature share the same scale, so evolutions grow visibly (exception: Palmiro, whose levels 2-4 are enlarged by 1.35, 1.55 and 1.72, with faded edges). Where a web or a branch leaves the original picture, its edge is faded. Nicoletta level 4 is mirrored and enlarged to the width of the window, with the foot of the rock faded.

Names, level, description and numbers are not part of the images: the game draws them on top (see `style.css`).

- `guardiano.webp`, `guaritrice.webp`, `condottiero.webp`, `addestratore.webp`, `mercante.webp` (464x456): the character portraits, cropped to the art window with the edges faded. The black background is kept.

- `potion.webp`, `bolt.webp`, `blade.webp`, `stone.webp`, `meteor.webp`, `frost.webp`, `feather.webp` (464x456): the spell pictures, cropped around the object with the edges faded. The black background is kept.

- `vs.webp` (399x320): `ui/vs.jpg` with the black background made transparent and cropped to the letters.
- `battlefield.webp` (1344x756): `ui/battlefield.jpg`, the background of every screen except the open tavern.
- `tavern.webp` (1344x756): `ui/tavern.png`, the wooden table shown in Classic and Destiny while the tavern is open.
- `coin.webp` (192x192): `coin/coin.png`, used for the coins of the purse, the prices on the buttons and the spinning coin of a new badge.

- Gold cards have no pictures of their own: the game draws the level 4 picture inside `frame_y.webp` / `small_y.webp`.

- `face_<character>.webp` (240x288): tight crop on the face, no faded edges, for the top bar and the player panel.

## Shadow (on hold)

Half Light, half Night category, not in the game yet. `python3 mockups/shadow_card.py` rebuilds the mockups
`mockups/shadow-giacomo-*.png`: the Light and Night deck frames split on the diagonal, and half yellow, half purple
mana dots. Values and abilities on the mockups are proposals, not balanced.

## Spell effects

`img/fx_stone.webp` and `img/fx_blade.webp` are `spells/stone-shield.jpg` and `spells/sharp-blade.jpg` with the background removed. `img/fx_meteor.webp`, `img/fx_frost.webp` and `img/fx_feather.webp` are `spells/meteor.jpg`, `spells/frost.jpg` and `spells/phoenix-feather.jpg`, with the black background turned transparent by brightness; the meteor is also turned 35 degrees so that it falls straight down. `img/fx_bolt.webp` is `spells/bolt-strike.png` (already transparent), cropped. The game animates them on the card that receives the spell.

## Ability effects

`effects/` holds the originals of the artwork used to animate creature abilities, painted on a flat green background that is removed to make the files in `../img/`.

| Original in `effects/` | Game file in `img/` | Used by |
|---|---|---|
| `paw-closed.jpg`, `paw-open.jpg` | `fx_paw_closed.webp`, `fx_paw_open.webp` | Colore, paw swipe |
| `bite-upper.jpg`, `bite-lower.jpg` | `fx_bite_up.webp`, `fx_bite_low.webp` | Palmiro, bite |
| `soul.jpg` | `fx_soul.webp` | Ugo, soul |
| `web.jpg` | `fx_web.webp` (thrown), `fx_web_card.webp` (stuck on the card) | Andreina, web |
| `spine.jpg` | `fx_spine.webp` | Spinosa, thorns |
| `ghost-fire.jpg` | `fx_ghost_fire.webp` | Ciro, ghost fire |
| `venom-drop.jpg` | `fx_venom.webp` | Maura, poison; reuse it for new poison creatures |
| `axe.jpg` | `fx_axe.webp` | Zizabel's axe |
| `horn.jpg` | `fx_horn.webp` | Rina's horn |
| `eye.jpg` | `fx_eye.webp` | Adalberto's open eye |
| `dagger.jpg` | `fx_dagger.webp` | Burletta's dagger |
| `firewall.jpg` | `fx_firewall.webp`, `fx_firewall_fire.webp` | 5antino's Firewall |
| `reticle.jpg` | `fx_reticle.webp` | Sandr4's lock-on sight (turned red) |
| `supernova.jpg` | `fx_supernova.webp` | gold Gennaro's supernova sun (orange tint) |
| `moon.jpg` | `fx_moon.webp` | Mauro's crescent moon |
| `eye_shut.jpg` | `fx_eye_shut.webp` | Adalberto's eye, closed |
| `smoke.png` | `fx_smoke.webp` | Mariute, smoke (six puffs, generated by code) |

Category abilities have no artwork of their own: they use the category emblem (`img/cat_<category>.webp`).

## Adding a creature

1. Put the four originals in the folder of its category, as `name-level-1.jpg` to `name-level-4.jpg`.
2. Build `img/name_1.webp` to `img/name_4.webp` as described above.
3. Add it with `hero(...)` in `engine.js` and its texts (it, en, fr) in `script.js`.
4. Animate its ability: see "Adding an ability animation" below and the rules in `../../CONTRIBUTING.md`.

The Wanderers pictures have a smoky dark background instead of plain black, so they were cut out with `rembg` (model `isnet-general-use`), keeping the bright magic, sparks and blades by brightness; each one is a square crop of the original resized to 464x456, with soft lower and side edges and a transparent background.

## Adding an ability animation

1. **Artwork** (creature abilities only; category abilities use the emblem). Ask for one object on a flat pure green
   background (`#00FF00`), whole and with a margin around it. Save the original as `effects/<name>.jpg` (or `.png`),
   remove the green and save the game file as `../img/fx_<name>.webp`. Add a row to the table above.
2. **Both engines** (`engine.js`, `deck-engine.js`): the ability pushes `pow(<key>, from, targets)`, with what changes
   on each target (`n`, `heal`, `lost`, `armor`, `broke`, `sword`, `gain`): hearts, swords and shields come from these.
3. **`powers.js`**: add `<key>: { c: <category colour>, draw: <name> }` to `SHOTS`, the time the animation takes to
   land in `LAND` (or in `tally` when the marks wait for a longer one) and, if it needs its own handling, a branch in
   `play`. An animation is not shown on a target that dies from the attack: if the ability itself can kill, add its
   key to `KILLS`.
4. **`beasts.js`**: write the drawing and add it to `KINDS` (`draw`, `at`, `end`). Export its duration in
   `window.BazarBeasts` if other files need it. All drawings share two canvases (over and under the marks): pass
   `true` as the last argument of `BazarBeasts.play` to draw under them. Do not create a canvas per animation.
5. **Waiting times**, so that the fight does not move on too early: `schedule()` in `script.js` and `powBase` in
   `deck.js`. A new target field must also be copied in `playPowers` (`script.js`) and `powers` (`deck.js`).
6. Try it in Classic and Deck, on a phone screen and on a desktop one. Avoid `ctx.filter` blur: not every phone has it.

## Category emblems

`logos/category-emblems.png` is the sheet with the first seven emblems on black (without Plants). `logos/<category>.png` (ghosts, monsters, insects, night, light, beasts, plants, spells) are the single emblems with a transparent background, and `img/cat_<category>.webp` are the same pictures for the game. The coloured glow is not in the files: the game adds it, on the Cards page with CSS and in the Destiny draw on the canvas.

`logos/robots.png` is the Robots head, drawn as a flat shape in the colour of the others. The Robot pictures are in `robots/`: the two small ones are cut out from their black background by brightness, Sandr4 with `rembg` (model `isnet-general-use`) keeping its red glow.

`logos/wanderers.png` is the Wanderers compass, drawn as a flat shape in the colour of the others.

`logos/plants-original.png` is the Plants emblem as supplied, on black.

`logos/mode_classic.png` (crossed swords) and `logos/mode_deck.png` (a BC card pile) are the Classic and Deck mode
tiles; `img/mode_classic.webp` and `img/mode_deck.webp` are the same on a transparent background. The VS emblem is
shown only between the two players.

`logos/splash_wide.jpg` and `logos/splash_tall.jpg` are the title screen, landscape and portrait
(`img/splash_wide.webp`, `img/splash_tall.webp`): it is shown while the game loads and, on a phone, until it is tapped
to enter full screen.

`logos/destiny.png` is the puppet hand of the Destiny mode tile; `img/destiny.webp` is the same on a transparent background.
