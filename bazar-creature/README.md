# Bazar delle Creature

A card game against the computer or another player: buy creatures between fights, combine copies to make them stronger, then watch the two teams fight on their own.

It opens at `freeforreal.app/bazar-creature/` and is listed on the home page. Texts are in Italian, English and French; creature names are not translated.

There are nine creature families with three creatures each: Ghosts, Monsters, Insects, Night, Light, Beasts, Plants, Wanderers and Robots (see **Families** below).

The main menu has the three ways to play and three tiles: **Deck** (the 60 card mode, showing the card back and the chosen deck), **Cards** (one emblem for each category, then every card of that category at levels 1 to 4, with the **Gold collection** button at the top) and **Badges**. The Gold collection shows one category at a time, three large cards, with the nine emblems above to switch and a **Back** button like the other pages. Card lists show thumbnails; tapping one opens the full card in a carousel: the neighbouring cards are dimmed at its sides, and you browse with a swipe, the arrows, a tap on a side card or the keyboard. Tapping outside closes it.

The character is chosen in the same carousel. Against the CPU the difficulty buttons are at the top, and on the levels where the computer gets extra coins a notice says so for a few seconds when the game starts.

The gear has a **Main menu** button. Against the CPU a running game can be saved (one slot, on this device) or given up; online, leaving means losing.


The game opens on its title screen while it loads. On a phone, tapping it enters full screen in landscape (browsers do
not allow full screen without a tap; on iPhone it takes adding the game to the Home screen).

## Run it

Plain HTML, CSS and JavaScript, with no build step. From the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/bazar-creature/`. A push to `main` goes live through GitHub Pages after a few minutes.

## Learn to play

The **Learn to play** button, top left of the main menu, has two guided tutorials and the written rules. On the first visit
the game offers it once; it can be skipped and replayed at any time.

- **Classic tutorial:** 5 turns in the tavern with the Guardian: buying, fighting, refreshing, upgrading the tavern,
  levelling a creature up and using the Bolt.
- **Deck tutorial:** 4 turns with mana, attacking, blocking, levelling up and a spell cast while defending.
- **Rules:** one page with two tabs, Classic and Deck. It also opens from the settings menu and from the deck choice.

The tutorials run on the real game with fixed cards, draws and opponent moves (`learn.js`). Only the highlighted cards and
buttons respond, there are no timers, and nothing counts for badges or saved games. After a change to rules, costs or
screens, play both tutorials to the end.

## Opponents

- **CPU:** against the computer, with four difficulty levels, in Classic, Destiny or Deck mode.
- **Online:** a random player who is searching at the same time. After 20 seconds alone, the game offers the CPU.
- **Invite a friend:** a page where you create a named room and invite by WhatsApp, link or nickname. The room shows
  whether the friend accepted; then both press Play. Rooms last 24 hours.
- **Friends** (accounts only): add a friend by nickname; the request has to be accepted. The list shows who is online,
  in a game or offline, with their level, and lets you invite an online friend into your waiting room. The friend gets
  a window to accept or decline. "Online" means the game is open and visible (a signal every 10 seconds, offline after
  35). Only accepted friends can see it. The cross removes a friend (tap twice).

Online, each player picks a character (30 seconds), then every turn has 60 seconds to shop and 20 to use spells. Being
disconnected for more than 30 seconds loses the game. The home screen shows how many other people have the game open.

## Classic and Destiny

Against the CPU and online there are two modes: **Classic** (four of the nine creature categories are drawn for each
match) and **Destiny** (a single category is drawn). In both, the draw is the same for the two players and the tavern only
sells creatures of the drawn categories; spells are not affected. The draw is animated: the nine emblems spiral in faster
and faster, then the drawn ones burst out with their names (a tap after the burst skips the rest). A rematch or restart
against the CPU keeps the mode and draws again. The same category (Destiny) or the same group of four (Classic) does not
come out twice in a row. Online the four come from the shared match seed.

Online, the player who searches picks the mode; whoever has the game open and is not playing is asked to accept
(15 seconds). Two players searching the same mode are matched directly. In a challenge between friends, whoever creates
the room picks the mode.

## Rebirth and fallen creatures

In every mode, a creature that comes back (Nicoletta, Phoenix Feather, gold Ugo) loses every penalty it had: Mariute's
smoke, Frost, gold Pierpaolo's roar, Andreina's web and Sandr4's mark (gold Sandr4 locks onto someone else). Nicoletta's
rebirth shows only the phoenix (gold also throws fire at the enemies).

A creature already taken down by a blow gets no further ability on it (Tunzio, Colore, Maura, 3miliano, Mariute). An
ability that does the killing is still animated. Mariute's lost attack leaves the card when the sword mark appears.

## Deck mode

A second way of playing: each player has a 60 card deck and pays for cards with mana. It is played against the CPU,
against a random opponent (**Online**) or with a friend (**Invite a friend**). Pick it from **How do you want to play?**;
Before every game each player chooses the deck; the
**Deck** tile in the main menu sets the one that is preselected. A deck builder is not there yet.

The deck is shuffled in blocks of 5 cards (one mana of each colour, two creatures, one spell), so hands never go long without mana or creatures.

In this mode creature cards use their own frame (`img/deck_*.webp`), one color per category and a gold one. The mana cost
is in the circles under the art, each one a filled dot with an **M**: the category color for mana of that color, white for mana of any color (white M on the dark dots, dark M on yellow and white). Wanderers use a bordeaux frame and Robots a pink one. Spells use a silver version of the card with their cost in white dots. Creatures on the field look as in the classic mode, without the circles. Both decks show the card back: tap one to see it full size. The originals and the script
that builds these images are in `source-art/`.

### Ready decks

Each ready deck holds 4 of the 7 spells, 3 copies each.

| Deck | Creatures (4 copies each) | Spells (3 each) | Mana |
| --- | --- | --- | --- |
| Ghosts + Night | 6 creatures, 24 cards | Potion, Blade, Shield, Bolt | 12 + 12 |
| Monsters + Beasts | 6 creatures, 24 cards | Potion, Blade, Bolt, Feather | 12 + 12 |
| Insects + Light | 6 creatures, 24 cards | Potion, Shield, Bolt, Meteor | 12 + 12 |
| Plants + Beasts | 6 creatures, 24 cards | Blade, Shield, Frost, Feather | 12 + 12 |
| Wanderers + Monsters | 6 creatures, 24 cards | Potion, Blade, Frost, Meteor | 12 + 12 |
| Robots + Insects | 6 creatures, 24 cards | Potion, Blade, Bolt, Frost | 12 + 12 |

The CPU plays one of the other five. Online, both players use their own deck, even if it is the same one.

### Online

The deck is chosen before searching for an opponent; with a friend, or when accepting a challenge, once both are
connected (30 seconds, then the preselected one is taken). Both devices play the same game from the host's seed and send each other only the moves (`deck.js`). Time limits: 30
seconds for the first hand, 60 per turn, 20 to block, 15 to order the blows and 10 to use a spell; when time runs out
the game moves on by itself. A player who stays disconnected for 30 seconds loses. Wins against random opponents count
for level and badges, wins against friends do not.

### Turn

- Start: 30 health and 7 cards, with one redraw. Whoever goes first does not draw on turn 1.
- Each turn you draw a card and may put down one mana. Creatures cost 1, 3 or 5 mana: 1 of their category; 2 of it plus 1 of any; 3 of it plus 2 of any. Spells cost 2
  (Bolt 3) of any color and are paid automatically. Unused mana can be spent during the opponent's turn.
- **Sacrifice:** drag a creature card onto a different creature of yours and confirm: the one on the field burns and
  the new one takes its place. It gives temporary mana of its colour, 1 if it cost 1 or 3 and 2 if it cost 5 (whatever
  its level), spent first and lost at the end of the turn. Once per turn, only on your own turn, never a creature that
  arrived this turn, and its "when it dies" effects do not trigger. With a free slot you must aim at the middle of the
  creature, otherwise the card is simply placed next to it.
- Dropping a card onto a creature (to evolve or to sacrifice) and merging two on the field ask for confirmation: the
  label under the creature confirms, the ✕ at its top right (or a tap elsewhere) cancels.
- Up to 5 creatures on the field. A turn cannot end with more than 7 cards in hand: with 8 the player picks one to discard (when the turn timer runs out it is picked automatically).
- A new creature attacks from the next turn, but can block right away.
- A creature that attacks turns sideways and darkens: it cannot block until its owner's next turn. Peppe is the
  exception: he stays upright and can always block.
- You lose at 0 health, or if you must draw from an empty deck. A heal that would arrive after that (Peppe falling in the same blow, for example) does not bring the player back.

#### Spells

| Spell | Effect at levels 1 / 2 / 3 / 4 | Coins | Stronger with |
|---|---|---|---|
| Potion | Recover 3 / 5 / 7 / 9 health | 1 / 2 / 3 / 4 | Ghosts |
| Lightning | 2 / 3 / 5 / 7 damage to an enemy creature | 1 / 2 / 3 / 4 | Night |
| Sharp blade | +1 / 2 / 3 / 4 attack for one fight | 1 / 1 / 2 / 3 | Monsters |
| Stone shield | +2 / 3 / 5 / 7 shield for one fight | 1 / 1 / 2 / 3 | Insects |
| Meteor | 1 / 2 / 3 / 4 damage to every enemy creature, straight to health | 2 / 3 / 4 / 5 | Light (+1) |
| Frost | An enemy creature has -2 / 3 / 5 / 7 attack for one fight | 1 / 1 / 2 / 3 | Plants (+2) |
| Phoenix Feather | If your creature falls in the next fight, it returns once with 1 / 3 / 5 / 7 health | 1 / 2 / 3 / 4 | Beasts (+2) |

Frost and smoke only take the attack the creature has at that moment: any attack gained afterwards counts in full.

Lightning, Meteor and Frost are used right before the fight, when both teams are on the table.

### Combat

- Press **Attack** to pick every ready creature, tap the ones to leave out, then press it again. One attack per turn.
- The defender has 20 seconds: tap one or more of their creatures, then the attacker they block, and press **Block**.
  Each creature blocks one attacker; several can block the same one. A colored line links each blocker to its
  attacker. Trapped creatures cannot attack or block.
- An attacker with several blockers chooses the order to hit them in (15 seconds).
- After that each side casts as many spells as its mana allows, even on the same creature, defender first. There are
  10 seconds for each spell; press Pass to stop. Then the attackers strike one at a time.
- Unblocked attackers hit the player. A blocked attacker hits its blockers in that order; damage goes on
  to the player only if they all die. All blockers hit back.
- When the combat is over, and at the end of every turn, every surviving creature gets all its health and shield
  back, so damage from spells and abilities does not carry over. There is no animation for this, so that it does not
  look like healing.
- Wanderers: with at least two different ones on the field, each has +1 shield. Burletta's first attack deals +1
  (+2 from level 3) and a blocker it kills does not hit back; gold Burletta cannot be hit until it attacks or blocks.
  Zizabel removes 1 to 4 shield from each creature it hits when attacking; gold keeps it. Lahiri makes your spells worth
  +1 (+2 from level 3); with gold Lahiri on the field the first spell of the game returns to your hand. While Lahiri is on the field your spells turn purple, with runes around the target.
- Robots: with at least two different ones on the field, each has +1 attack. 3miliano fires a bolt of 1 (2 from level 3)
  that ignores shield every second time it attacks or blocks (gold: two targets). 5antino reduces the first damage each
  of your creatures takes in a turn by 1, 1, 2 or 3 (gold cancels it). Sandr4 marks the enemy with the most health when
  played or levelled up, which takes +1, 1, 2 or 3 damage from every hit (gold locks onto another when it falls).
- Andreina traps an enemy for the rest of the turn she is played or levelled up and for the opponent's turn, at
  any level.
- Abilities: Peppe must block if he can; only the enemy with the least health among those able to block can block Adalberto; while an enemy is
  trapped, attacking Insects get +1 (+2 with gold Andreina). Plants: with at least two on the field, a wounded
  Plant that survives an exchange recovers 1; Aspasio alternates extra damage and healing you; Mariute lowers the
  attack of whoever trades blows with it until the combat ends (never below 1); Spinosa shoots thorns when it dies.

When there is nothing left to play or attack with, the turn ends by itself. The end of a game shows the same window as
the other modes. Attacks and spells use the same effects as
the classic fights, plus a potion animation.

Mana cards stay on the table as a visible pile per color; the badge shows how many are still unspent.

When a creature is wounded and healed by the same blow (Palmiro, Plants), the damage shows first and then the health
comes back.

In the hand, the number on top of each card is its mana cost: green when the mana already on the table is enough to
play it, grey when it is not. The mana a sacrifice would give does not count until the creature has been sacrificed.

### Levels and spells

- A copy dragged onto a creature takes it up one level (up to 4) for the creature's mana cost, with full health, after confirming.
- Two copies of a creature already on the battlefield merge when one is dragged onto the other on your turn, for the creature's mana cost: two of the same level (1+1, 2+2, 3+3) or a level 1 with a higher one (2+1, 3+1). The result is one level up, keeps the boosts of both, has full health and uses its arrival ability again.
- A level 4 creature can be made gold for its cost + 2, with no copy needed.
- Potion, blade and shield used on a creature last until the end of the turn they are used in (extra HP absorb damage first,
  so nothing dies when they wear off). The potion can only go on a creature, never on a player. Two equal spells in hand merge, up to level 3, by paying the spell's cost: Potion +2/+4/+6,
  Blade +2/+3/+5, Shield +1/+2/+3, Bolt 2/4/6, Meteor 1/2/3, Frost 2/3/5, Feather 1/3/5.
- Meteor (cost 3) hits every enemy creature, +1 with a Light creature on the field. Frost (cost 2) takes attack from an
  enemy creature until the end of the turn, +2 with a Plant. Phoenix Feather (cost 2) makes your creature return once if
  it falls before the end of the turn, +2 health on a Beast.

Deck mode has its own creature stats and abilities (`deck-engine.js`, texts in `deck.js`). Character powers are not used:
characters are only portraits. Wins against the CPU do not count for badges, and a game cannot be saved.

### Deck mode difficulty

| Level | CPU |
| --- | --- |
| Easy | Makes mistakes, stops early, never answers with spells |
| Medium | Plays properly, with a few slips |
| Hard | No slips, 5 extra health |
| Legend | No slips, 12 extra health and 1 extra card |

## Accounts, levels and leaderboard

## Badges

| Badge | Bronze, silver, gold | What counts |
|---|---|---|
| Against the CPU | 1, 10, 50 wins | every difficulty |
| Online | 1, 10, 50 wins | random opponents only, not friends |
| Online streak | 3, 5, 10 wins in a row | random opponents only; a loss, a draw or leaving resets it |

Badges are only for show and are saved in the browser. The images are in `img/badge_*.webp` (originals in `source-art/`).

No account is needed to play. Signed in players have a level and appear in the leaderboard (gear menu or home screen).
Only wins in random Online games count: level 2 after 3 wins, then each level needs one win more than the previous.
Wins are reported by the player's browser, so they can be faked.

## Rules

### A match

- You and your opponent each pick one of four characters and start with **30 health**. The first to reach zero loses.
- You get 3 coins on turn 1, then one more each turn, up to 10. Unspent coins are lost.
- Each turn: shop, level up, arrange your team, then the two teams fight.

### Tavern, hand and battlefield

- The tavern offers **4 creatures and 2 spells**.
- A creature costs 3, 7, 9 or 10 coins at level 1, 2, 3 or 4, and always sells for 1. A new offer costs 1 coin. You can freeze the offer for the next turn.
- If you have a creature at level 2 or higher, one of the 4 offers is always a level 1 copy of it.
- The tavern level decides how often a creature shows up already levelled (chance for each of the 4 offers):

| Tavern | Level 1 | Level 2 | Level 3 | Level 4 |
|---|---|---|---|---|
| 1 | 100% | - | - | - |
| 2 | 90% | 10% | - | - |
| 3 | 78% | 17% | 5% | - |
| 4 | 68% | 21% | 8% | 3% |
- Hand and battlefield hold 5 cards each. A creature can be bought into the hand or straight onto the battlefield. A spell can be used straight from the tavern (tap it, or drag it onto a creature or onto yourself) or kept in hand; the Bolt, Meteor and Frost always go to the hand.
- Upgrading the tavern unlocks stronger spells and higher level creatures. The base price is 4, 6 and 8 coins, and it drops by 1 each turn.

### Levelling up

| To reach | Cards used | Level 1 copies in total | Coins |
|---|---|---|---|
| Level 2 | 3 level 1 | 3 | 2 |
| Level 3 | level 2 + 2 level 1 | 5 | 2 |
| Level 4 | level 3 + 2 level 1 | 7 | 2 |
| Gold | level 4 + 1 level 1 | 8 | 4 |

Two identical cards of level 2 or of level 3 also make the next level, for 2 coins, instead of the two level 1 copies.
Level 1 copies are used first when you have them.

Selling asks for confirmation, both from the open card and when a card is dragged onto the tavern. While the tavern is
open the table is a wooden board.

Cards can come from the hand or the battlefield. Permanent bonuses are kept. A gold card has its normal ability plus an extra one, and stays in your collection (saved in the browser) after the match.

### Combat

- Attacks go in rounds until one team has no creatures left: one whole team attacks, left to right, then the other. Who starts alternates each turn.
- Then every surviving creature hits the opposing player once.
- A hit takes away shield first, then health. Shield wears down to 0 and comes back after the fight. The Bolt, poison and gold Mauro's Night creatures hit health directly. 5antino's Firewall also reduces the Bolt or the Meteor when that is the first damage a creature takes. The Bolt strikes as soon as it is used, before the fight: a creature it brings down does not take part, and cannot be targeted again (a second Bolt stays in hand).
- The defender hits back, even if it dies.
- Excess damage on a killed defender goes to its player.
- After the fight **the whole team comes back** with full health. No creature is lost.

### Families

Creatures of the same family help each other, and each spell is stronger with one family.

Opening a creature card shows, under its own ability, a box with its family: emblem, name and family bonus, with the
rules of the mode being played (Classic or Deck). For the bonuses that need two creatures on the battlefield (Plants,
Wanderers, Robots) a green **Active** line appears when the bonus is on.

| Family | Creatures | Spell | Bonus |
|---|---|---|---|
| Ghosts (blue) | Ciro, Massimo, Ugo | Potion (heals you) | +2 with a Ghost on the battlefield |
| Monsters (turquoise) | Franco, Pierpaolo, Tony | Sharp blade (attack) | +1 on a Monster |
| Insects (orange) | Maura, Andreina, Rina | Stone shield (shield) | +1 on an Insect |
| Night (purple) | Mauro, Palmiro, Daniele | Lightning (damage) | +2 with a Night creature on the battlefield |
| Light (yellow) | Gennaro, Peppe, Adalberto | Meteor | +1 with a Light creature. At the end of a fight you recover 1 health for every Light creature still alive |
| Beasts (red) | Nicoletta, Colore, Tunzio | Phoenix Feather | +2 health on a Beast. When a Beast falls, the other Beasts get +1 attack (at most +2 each per fight) |
| Plants (green) | Aspasio, Mariute, Spinosa | Frost | +2 with a Plant on the battlefield. With at least two Plants standing, each wounded Plant recovers 1 at the end of a round |
| Wanderers (bordeaux) | Burletta, Zizabel, Lahiri | none | With at least two different Wanderers on the battlefield, each has +1 shield |
| Robots (pink) | 3miliano, 5antino, Sandr4 | none | With at least two different Robots on the battlefield, each has +1 attack |

- Franco and Pierpaolo trigger when played or levelled up, **once per turn each**.
- Massimo gives +1 health at the start of a fight to one ally, the leftmost.
- Franco gives the other creatures +1 health (+2 from level 3), Pierpaolo +1 attack to one (+2 from level 3), with no extra for Monsters.
- Tony gains +1 attack at the end of a turn, up to 3 times per level.
- A creature trapped by Andreina does not hit back or use smoke or poison while it is trapped; a Mariute brought down by Burletta's first strike leaves no smoke. Random ability damage never picks gold Burletta while she is hidden.
- In Deck mode, gold Pierpaolo's roar lasts until the end of the turn, and the arrival damage of Ciro, gold Gennaro and gold Nicoletta is stopped by shield.
- Andreina traps one enemy; the gold card makes Insects hit it harder.

### Light creatures

| Creature | Ability (grows with level) | Gold card also |
|---|---|---|
| Gennaro | Gains +1 attack (+2 at levels 3-4) every round of the fight | Deals 2 damage to all enemies when the fight starts |
| Peppe | Enemies must hit him first; when he dies you recover 1 to 4 health | His allies come back to full health when he dies |
| Adalberto | Targets the enemy with least health, with +1 damage (+2 at levels 3-4) | Excess damage to the player is doubled |

### Beasts

| Creature | Ability (grows with level) | Gold card also |
|---|---|---|
| Nicoletta | The first time she dies in a fight she returns with 1, 2, 3 or 5 health | On rebirth, 2 damage to all enemies |
| Colore | When he attacks, 1 to 4 damage also to the weakest enemy beside the target | Hits both enemies beside the target |
| Tunzio | Whoever hits him takes 1, 1, 2 or 3 damage | The spikes ignore shield |

### Plants

| Creature | Ability (grows with level) | Gold card also |
|---|---|---|
| Aspasio | One attack deals +1 to +4 damage, the next heals the most wounded Plant by the same amount | Every attack does both |
| Mariute | Whoever trades blows with it loses 1 or 2 attack for the fight (never below 1) | Also the two enemies beside |
| Spinosa | When it falls it shoots 1 to 4 thorns of 1 damage at random enemies | Each thorn deals 2 |

### Wanderers

| Creature | Ability (grows with level) | Gold card also |
|---|---|---|
| Burletta | Its first attack in a fight strikes first with +1 damage (+2 at levels 3-4); a target it kills does not hit back | Cannot be hit until it attacks |
| Zizabel | When it attacks, first removes 1 to 4 shield from the target | The removed shield becomes its own |
| Lahiri | While on the battlefield your spells are worth +1 (+2 at levels 3-4); two copies do not add up | The first spell of the match used with it on the battlefield stays in your hand |

### Robots

| Creature | Ability (grows with level) | Gold card also |
|---|---|---|
| 3miliano | Every other hit it fires a bolt of 1 to 4 damage at a random enemy, ignoring shield | The bolt hits two enemies |
| 5antino | The first damage each of your creatures takes in the fight is reduced by 1, 1, 2 or 3 | That first damage is cancelled |
| Sandr4 | When the fight starts it marks the enemy with the most health, which takes +1, 1, 2 or 3 damage from every hit | When the target falls it locks onto another |

### Characters

| Character | Ability |
|---|---|
| Guardian | Takes 1 less damage each time (minimum 1) |
| Healer | Once per turn, pay 1 coin to recover 6 health |
| Warlord | From turn 7, once per turn, pay 4 coins to give a creature +1 attack and +1 health for good |
| Trainer | Levelling up costs 1 coin instead of 2 (gold still costs 4) |

The exact values and ability of every card are in `engine.js`; the texts players read are in `script.js`.

## Difficulty

| Level | How it plays | Extra coins per turn |
|---|---|---|
| Easy | Simple buying and levelling | 0 |
| Medium (default) | Looks for the copies it needs, freezes the tavern offer, sells spare creatures | 1 |
| Hard | Plays a strategy: picks a family, tries fights against your last team, orders its own, aims its spells | 1 |
| Legend | Same as Hard | 2 |

The computer sees only what a player would see: it chooses its spells before the player's last ones land.
Daniele's rage triggers every time it loses health, whatever the source. The levels were tuned with simulated games, not with real players.

## On screen

- Every screen has a stone battlefield background; in landscape it is fitted to the whole screen so its frame stays visible.
- The column on the right holds your character. In a fight the opponent sits above it, with the VS between the two, and a thin line separates the two teams. While shopping it ends level with the cards in hand.
- In the texts, "creature" is the general word; "Monsters" is only the name of one family.
- The end of fight summary counts only the damage players actually take; health recovered in the fight is not subtracted.
- On phones the game is played in landscape only. In portrait it asks you to turn the phone, and goes full screen where the browser allows it.
- Tap a card to open it (tap outside to close), or drag it to buy, place, move, cast or sell.
- Levelling up plays an animation; a tap skips it, another tap closes it.

## Files

| File | Content |
|---|---|
| `index.html` | Page structure |
| `engine.js` | Rules, cards and computer player. No DOM: it also runs in Node |
| `online.js` | Matchmaking and two player rooms |
| `social.js` | Invite page, friends, levels, leaderboard |
| `script.js` | Interface, texts, animations, collection, online match |
| `style.css` | Layout for phones, tablets and computers |
| `deck-engine.js` | Deck mode rules and computer player. No DOM: it also runs in Node |
| `sacrifice.js` | Deck mode sacrifice: the creature burning, the temporary mana and its fading at the end of the turn |
| `beasts.js` | The effects drawn on the hit card itself: Tunzio's claw gashes (canvas), Colore's paw swipe (`img/fx_paw_closed.webp` flies in, `img/fx_paw_open.webp` shows while it presses) and Palmiro's bite (`img/fx_bite_up.webp` and `img/fx_bite_low.webp` snap shut, then life flows back to whoever heals) and Ugo's soul (`img/fx_soul.webp` leaves his card and enters the ally he strengthens), Andreina's web (`img/fx_web.webp` flies from her and sticks on the trapped enemy as `img/fx_web_card.webp`) and Spinosa's thorns (`img/fx_spine.webp` shot into the cards hit) and the Beasts' pack mark (the category logo `img/cat_beasts.webp`, tinted red, rises from the fallen Beast and stamps the others) and the venom drop (`img/fx_venom.webp`, Maura and any future poison creature) falls on the hit card and drips, and Ciro's ghost fire (`img/fx_ghost_fire.webp`) flies straight from him and sets the hit card alight, and the life heart (drawn in code, with the health given written on it) used by every creature that gives health: it flies to the ally, or to the player's life total; the sword (drawn in code) does the same for every creature that raises attack, and Mariute's smoke (`img/fx_smoke.webp`, six puffs generated by code) drifts straight to the enemy, greys its card and shows the attack lost. Zizabel's axe (`img/fx_axe.webp`) spins from her card, sticks in the enemy and shatters its shield. Emiliano's short circuit drops the lightning of the bolt spell (`img/fx_bolt.webp`). After a creature's own animation, a heart (health), a sword (attack) or a shield with `+N`, or a red `-N`, shows on each card changed; potions and spells don't use them. When the shield takes all or part of a hit, that part shows on the shield and only the health really lost shows as damage. A bonus that lasts for one blow (sword +N) also raises the attack number on the card while the blow lands, then the number goes back. The same happens with Aspasio's extra damage and with the Insects' bonus against a webbed enemy. Spells in your hand show their real value, in green, when a card on the field raises it; when the bonus depends on who receives the spell, that value appears on the right creature while you choose the target. Attack below the card's own value is shown in red. Gold Palmiro's full heal shows a heart, the character's power shows what it changes, and the opponent's spell in Deck mode is shown with its real value. Rina's horn (`img/fx_horn.webp`) charges from her card and sticks into the middle of the target. Adalberto's eye (`img/fx_eye_shut.webp`, then `img/fx_eye.webp`) opens under the prey and hits it with a beam. Burletta's dagger (`img/fx_dagger.webp`) comes out of the shadow behind the target and stabs it. 5antino's Firewall (`img/fx_firewall.webp` with `img/fx_firewall_fire.webp`) rises in front of his allies at the start of the fight (Deck: only when he enters the field) and shatters on the first hit. Sandr4's sight (`img/fx_reticle.webp`) flies from her onto the locked enemy, stays on that card and lights up when it is hit. Gold Gennaro's supernova (`img/fx_supernova.webp`) rises from his card, swells and explodes over the whole enemy team. Mauro's moon (`img/fx_moon.webp`) rises above him as night falls and its beams touch his Night creatures. Gold Pierpaolo's roar (drawn in code) sends shockwaves and blue sparks from his card to the strongest enemy, which shakes, is pushed back and fades. The Plants' Roots (drawn in code, with the category logo `img/cat_plants.webp`) grow around each wounded Plant that recovers health. The Light creatures (drawn in code, with the category logo `img/cat_light.webp`) are lit by sunrays before their hearts fly to the player's life total. All of them draw on two shared canvases (under and over the marks); small screens use a lower resolution, and if frames get slow the resolution drops to 1x and the glow is switched off. |
| `powers.js` | Ability effects: the creature that acts lights up and its own effect reaches the targets (thorns, poison, claws, web, moon...). The engines only record who did what (`pow` in the Classic frames, `pow` events in Deck mode), without changing the rules. Targets that die from the attack get no animation, unless the ability itself kills (`KILLS`) |
| `burn.js` | The death animation, the same in every mode: the card burns from the inside and embers fly away |
| `deck.js`, `deck.css` | Deck mode: deck choice, playing field, texts in three languages |
| `learn.js`, `learn.css` | Learn to play: the written rules and the two tutorials, in three languages |
| `manifest.webmanifest` | Full screen landscape when added to the home screen |
| `img/` | Images the game loads |
| `source-art/` | Original pictures and how the game images are built: see [`source-art/README.md`](source-art/README.md) |
| `fonts/` | Cinzel and Alegreya Sans, with their licences |

## How online play works

Matches use Supabase Realtime (broadcast and presence) on the project the site already uses. Saved rooms need
`supabase/migrations/0005_bazar_rooms.sql`; without it, inviting falls back to a plain link. Friends need
`supabase/migrations/0006_bazar_friends.sql`; without it, the invite page stays as it was, with invites by nickname.
`supabase/migrations/0008_bazar_deck_mode.sql` lets a room remember Deck mode; without it, an invite by nickname to a
Deck game is announced as Classic, but the game that starts is still in Deck mode.
The two browsers exchange their teams and each computes the
same fight from a shared random seed, so a rule change in `engine.js` needs both players on the same version.

There is no server check: a modified client can cheat. Add one before any online ranking.

To test without Supabase, define `window.BazarTransport(name, id, since, handlers)` before the scripts load (for
example on top of `BroadcastChannel`).

## Changing things

- **Numbers:** the constants at the top of `engine.js` (health, coins, shop size, level up costs).
- **A new creature:** follow "Adding a creature" in [`source-art/README.md`](source-art/README.md). If you add a family, also add its frame, colour, spell bonus and texts.
- **Abilities that reach other cards:** record them in `engine.js` and `deck-engine.js` with `pow(...)`, and give the creature its effect in `powers.js`, so players can see where damage and bonuses come from.
- **Texts:** `script.js`, always in all three languages. Long ability texts shrink to fit the card, so check them on a small screen.
- **After a rule change:** update the rules shown in the game (`learn.js`), check both tutorials, and update this file.
- **Balance:** `engine.js` can be loaded with `require()` in Node to play many games without the interface.

## Card sheet

On a phone held sideways, an opened card takes the full height on the left, with name, ability text and stats in large
type on the right (shop, hand, battlefield, card pages, gold collection and deck mode). Character selection uses the same
layout. Larger screens keep the previous layout.
