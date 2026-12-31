# Contributing

Free For Real is one site with many games that share the same rules, the same account system and the same menu.
Every game lives in its own folder and is credited to the person who wrote it. These rules are written for people
and for AI assistants (Claude, Codex...) that add or change games: read this file and the root `README.md` before
writing code.

Collaborators push directly to `main`, which is what GitHub Pages publishes at https://freeforreal.app. There are no
pull requests: whatever you push goes live, so test the game in a browser (phone size and desktop) before you push.

## The idea of the site

- Free games in the browser, forever: no ads, no purchases, no tracking.
- If a game has coins or a shop, they are only a gameplay mechanic, never a real transaction.
- An account is optional. A guest plays with progress saved only in the browser; an account is a nickname and a
  password, with no email and no personal data, to sync progress and appear on the leaderboard. Without an email there
  is no recovery if the password and the recovery code are lost: say this clearly wherever an account is created.
- Languages: Italian, English and French, in every game.

## Rules for every new game

1. **Original.** Either an original game, or inspired by a real game without infringing its copyright.
2. **Research first.** Before starting a game inspired by another, check the original on the internet. Then change some
   things and use original names (game, characters, elements).
3. **Written from scratch.** Look, graphics, names and code are your own: no graphics, sounds, text or code taken from
   other games. Each game has its own visual identity, chosen on purpose to differ from the other games on the site and
   from the game that inspires it.
4. **Traditional games** (draughts, scopa, tic-tac-toe, billiards): the rules belong to everyone, but graphics, code and
   text are still your own.
5. **Credits.** If a game is inspired by one made popular by others, or follows rules made popular by others, say so
   and name the authors in the **Credits** section of the root `README.md`, even when no licence requires it. If the
   original has an open-source version, mention it. Libraries you bundle (for example three.js) are credited in the
   README with their licence.
6. **Clean words everywhere.** No game shows, asks for or accepts vulgar, obscene or sexually explicit words, slurs
   against anyone or words about sexual violence, in any of the three languages. This includes word lists: remove such
   words at the source.
7. **Authors.** Name the author of each game in its entry in the root `README.md` ("by ..."). Do not change the author
   of an existing game.

## Platforms

- By default every game is made for phone and tablet.
- A game is optimised for desktop only when this is decided explicitly for that game. Example: Camo Clash is for PC
  and tablet and refuses to start on a phone.
- Dark theme: it can only be turned on from a computer (switch in the settings, off by default); on a phone the game
  stays light.

## Common interface

- Pause, language and leaderboard use the same interface in every game, with the game's own theme and graphics.
  It opens from the gear icon at the top, with roughly the same entries (settings, language, leaderboard and, where
  needed, mode, difficulty, instructions). Pause only where it makes sense for the game; the leaderboard only if the
  game has one.
- Do not invent a new menu. Start from an existing game and copy the structure of its menu: `tris/` for a simple game,
  `cosmy/` for one with pause and levels.
- Menu texts live in per-language strings inside the game's script (`it`, `en`, `fr`).

## Bazar delle Creature: ability animations

Every ability must be visible on the table, with an animation that matches the card and what the ability does (a bite
is animated as a bite). It plays as many times as the ability happens, and not on a target that dies from the attack
(unless the ability itself kills: `KILLS` in `powers.js`). When you add or change a creature or a category:

- **Category ability** (shared by a whole category, for example the Beasts' pack): animate it with the category logo,
  `bazar-creature/img/cat_<category>.webp`, tinted with the category colour. Example: the pack mark in
  `bazar-creature/beasts.js`.
- **Health, attack and shield changed by a creature ability** (new creatures included): first the creature's or the
  category's own animation (spines, scratch, fire, smoke...), then the mark on the card that changes: a heart for
  health, a sword for attack, a shield for shield, with `+N` in white or `-N` in red. The creature's animation makes
  the fight lively; the mark says what changed. Life going to the player flies as the same heart.
  - Heart, sword and shield are automatic: `marks()` in `bazar-creature/powers.js` reads what the engine puts on each target of
    the ability (`n` damage, `heal`, `lost`, Ugo's `up`, the pack). Targets with `gain` or `sword` use `draw: 'heart'` /
    `draw: 'sword'`. A new ability only has to carry those fields, in both `engine.js` and `deck-engine.js`, and set how
    long its own animation takes to land in `LAND`.
  - The shield mark is automatic too: `armor` (given) and `broke` (taken away) on the target. Fixed bonuses that are
    always on (gold Franco, the Wayfarers' company) have no animation.
  - Potions and spells do **not** use these marks: they keep their own animations.
  - Normal attack damage stays the red number.
- **Creature ability** (belongs to one creature): animate it with artwork made for it, an image of the thing that acts
  (Palmiro's jaws, Ugo's soul, Andreina's web, Spinosa's thorns), stored as `bazar-creature/img/fx_<name>.webp`.

Both modes (Classic and Deck) must show it, and the effect of the rules stays in the engines, not in the animation.
The original artwork goes in `bazar-creature/source-art/effects/`. The files to touch, step by step, are in "Adding an
ability animation" in `bazar-creature/source-art/README.md`.

## Technical structure

- One folder per game with `index.html`, `script.js` and `style.css`: plain HTML, CSS and JS, no build step, so that it
  runs on GitHub Pages as it is. If a game really needs something else (for example three.js with a build), say so
  before writing it. Existing exceptions: `camoclash/` and `fighter/` use three.js with an esbuild step (sources in
  `src/`, `script.js` is the output).
- `shared/` holds the code common to all pages: accounts and leaderboard (`auth.js`), dark theme (`theme.js`), SEO in
  three languages (`seo.js`), icons, confetti, dialogs. Changing a file in `shared/` changes every game: test several.
- **Every game that saves progress must be registered in `KNOWN_GAMES` in `shared/auth.js`.** Otherwise a guest's
  progress is not migrated when they create an account.
- Accounts, progress and leaderboard use Supabase: migrations in `supabase/migrations`, account recovery in
  `supabase/functions/recover-account`. The database is shared by all games: never edit an old migration, add a new
  numbered one, and talk to the repository owner before changing the database, because applying it is not part of a
  push.
- SEO in three languages: Italian at `/<id>/`, English at `/en/<id>/`, French at `/fr/<id>/`, linked by `hreflang`
  tags. The Italian text is written in full in the HTML. `en/` and `fr/` are generated by `tools/build-lang.mjs`: never
  edit them by hand. A GitHub workflow rebuilds them after each push to `main`; to check locally run
  `node tools/build-lang.mjs`.
- A game's address is never renamed once published (Blokky still lives at `/blokko`), so links and saved progress keep
  working.

## Checklist for a new game

1. A folder `<id>/` with `index.html`, `script.js`, `style.css`, built like an existing similar game.
2. The id added to `KNOWN_GAMES` in `shared/auth.js` if it saves progress.
3. Preview image `icons/og/<id>.png`, 1200x630.
4. A tile in the home page (`index.html` at the root) with a square cover `icons/covers/<id>.jpg` (400x400, a real
   screenshot of the game), a short description `<id>-short` in `HOME_STRINGS` for the three languages and an entry in
   the structured-data list. Do not write the number of games anywhere. Add it to
   `sitemap.xml` and in the games list of the root `README.md`, with the author and, if needed, an entry in Credits.
5. Texts in Italian, English and French; clean words only.
6. Tested on a phone-size screen, and on desktop if it is meant for desktop.
7. Push to `main`.
