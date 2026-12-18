# Lantern Duel 🏮

An original, complete card game that plays offline in a desktop browser from
its own static files. No network requests, no dependencies, no build step.

## How to play

Open `game/index.html` in Chrome (or run `node main.ts`, which copies the game
to `out/`, then open `out/index.html`).

- You and the Lantern Keeper each start at **20 life** with a 20-card deck.
- Each turn you get **3 energy** (lanterns) and draw a card.
- Click a card in your hand to play it — or press its number key (**1–7**).
  **Space** ends your turn.
- Cards strike (damage), guard (shield, which absorbs damage first), mend
  (restore life), or draw more cards. Every card shows its energy cost,
  suit, type and effect.
- The Keeper then plays its own hand with a simple readable AI: it heals
  when hurt, shields when exposed, and otherwise hits as hard as it can.
- First to reduce the other to 0 life wins; the game ends on a victory or
  defeat screen with a turn/life summary and a rematch button.

## What's inside

- `game/index.html` — the whole game: title screen, duel table with both
  hands, life/shield/energy displays, battle log, win and loss screens.
- `main.ts` — Node 22 entry point; copies `game/` to `out/`, and
  `node main.ts --check` verifies the deliverables.
- `screenshots/` — real renders of the game (title, mid-duel, end screen).
- `LICENSE` — MIT.

All names, art (CSS + emoji), sounds (none) and rules are original to this
entry; it is not a copy of any commercial game.
