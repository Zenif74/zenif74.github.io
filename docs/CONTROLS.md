# Controls

Keyboard or touch. Both write to the same input, so they can be used together. Keys are read by physical position (`event.code`), so on AZERTY the A and Q actions stay where they are on QWERTY.

| Key | On the wave | In the air | In menus |
|---|---|---|---|
| A or ← | Carve down the face | Turn left | |
| D or → | Carve up the face | Turn right | |
| W or ↑ | Paddle, then pump at the bottom of the face | | |
| S or ↓ | Slow down, so the barrel catches up. In the barrel with Shift: go deeper, which pays up to five times as much | | |
| Space | Take off, then launch off the top. Works anywhere on the face while climbing | | Activate |
| Shift | Hold when the barrel opens: it takes you in and keeps you low | Grab | |
| Q / E | | Roll left / right | |
| R | Hold 1 s for the next paddle-out | | Title, from results. All lessons, after a lesson |
| Esc | Pause and resume | | Back |
| Enter | | | Start or continue. On results, go again |
| C | | | Class Mode, from the title. Copy the score line, from results |
| F, then 0 to 9 | | | Type a friend's four-digit code, from the title. Backspace deletes, C switches the mode, Esc goes back |
| L, then 1 to 6 | | | Learn to Surf, from the title or the first-visit screen. A number picks a lesson, Esc goes back |
| Tab, arrows | | | Move between controls |
| N | | | Next beach, from the title |
| P | Performance overlay | | |
| M | Sound on or off. Off until you press it | | The same. The title has a button that shows it |

## Touch

| Button | On the wave | In the air | Paddling |
|---|---|---|---|
| Climb ▲ | Carve up the face | Spin | |
| Drop ▼ | Carve down the face | Unspin | |
| Slow | Slow down, so the barrel catches up. In the barrel with Tuck: go deeper, which pays up to five times as much | | |
| Pump | Pump at the bottom of the face | Flip | Paddle |
| Launch | Launch off the top, from anywhere on the face while climbing | | Stand up |
| Tuck | Hold when the barrel opens. The button grows when it is time | Grab | |
| Pause, speaker | Top left. The pause menu has Next wave, settings, sound and the title | | |

- Climb, Drop and Slow are under the left thumb, the rest under the right. The middle 45% of the screen has no buttons.
- A touch counts for the nearest button up to 1.75 button radii away. A thumb can slide from one button to the next without lifting.
- The button that answers the current prompt lights up. A button with nothing to do fades.
- A Pump still held as you launch does not become a flip. Press it again in the air.
- A friend's code has its own number pad, so the iPad's keyboard never opens.
- A device whose main pointer is a finger starts with the buttons. A game key hides them, a touch brings them back. Settings can fix them to Always or Never.
- Zoom, double-tap zoom, text selection, the long-press menu and pull to refresh are refused. Panels taller than the screen still scroll.

Keys are ignored while Ctrl or Cmd is held. The game pauses when the window loses focus.

## How to ride

1. **Take off.** The first wave starts with you dropping in. On later waves, hold W to paddle and press Space when the wave lifts you. Later is worth more and is riskier.
2. **Pump.** The meter beside the rider shows your place on the face. Press W while it is lit, near the bottom. It answers Pump!, Too early, Too late or Too high. Pumping at the top costs speed.
3. **Carve.** Drop with A, climb with D. Hard turns earn more and cost speed. Let go and the board trims itself.
4. **Barrel.** The tube opens behind you. Hold S to slow down until it covers you, then hold Shift. Tap A and D to stay off the walls and run out ahead of the lip.
5. **Air.** Climb faster than 22 km/h and press Space as the prompt comes up. Hold it and the board launches at the lip, or tap it once you are there. Land within 25° of roll and 20° of your direction. If nothing happens the game says why: too slow, not at the lip, or wrong angle.
6. **Finish.** When the prompt says so, hold D to go over the top for a clean exit.

Some waves go in another order, and a card says so on the way out. **Early barrel:** it opens right away, airs come after. **Late barrel:** airs first. **Two barrels:** out of one, then into the next.

You wipe out if the foam or the lip catches you, if you drop below 7 km/h for 1.5 s, if you land badly, or if the barrel closes on you. The game says which, and what to do about it. The wave keeps its score.

## Learn to Surf

| Lesson | Goal |
|---|---|
| Pump | Three good pumps in a row. A mistimed one starts the count again |
| Carve | Hold one turn for a second without leaving the face |
| Pocket | Stay in the pocket for three seconds. The arrow at the top shows where you are |
| Launch | Launch at the lip and land it |
| Barrel | Get in, hold the tuck, come out |
| Exit | Climb over the top when the prompt says so |

The same screen, and the settings, have **Device report**: ten seconds on autopilot, then one line about the frame rate, how even it was, quality, screen and browser, ready to copy. An iPad with an uneven ride takes twenty seconds. Nothing is sent. [IPAD_TUNING.md](IPAD_TUNING.md) says what to do with the line.

Each lesson ends when the goal is met, or after 20 to 25 seconds. A fall starts the wave again. There is no grade, and best scores stay as they are.

## Scoring

The numbers are in `src/config/scoring.ts`.

| Action | Points |
|---|---|
| Distance | 1 per metre |
| Top speed | up to 500 |
| Carve / cutback / snap / floater | 100 / 250 / 400 / 300 |
| Barrel | 600 per second at the mouth, up to 3,000 next to the foam |
| Coming out of the barrel | 500, +300 for each second inside |
| Air | 800, +500 per 180°, +900 for a flip, +300 for a grab |
| Clean lip: launch pressed right at the lip | Air points ×2 |
| Late drop | 300 to 1,000, the later the better |
| Clean exit / drop in | 500 / 100 |
| Close call, escaping the foam | 400 |

Each maneuver within 3 seconds of the last adds 0.4 to the multiplier if it is a different move and 0.1 if it is the same one, up to ×4. The bar under the multiplier shows how long the chain has left. Moves fill Flow by 6 and risks by 14 more: clean lips, late drops, barrel exits and close calls. Stalling drains it, and a fall empties it. Full Flow doubles move points and adds speed for 8 seconds. It does not double the barrel. The word over the bar says what the last move added, "Moves ×2" while it is full, and "Flow lost" after a fall.

Session grade, from the best three waves: S from 145,000, A from 66,000, B from 18,000. Class Mode counts all three of its waves: S from 120,000, A from 55,000, B from 8,000. Doing what the prompts say earns an A. An S takes late drops, clean lips, spins and sitting deep in the barrel.

Barrel points are only safe once you ride out. Falling inside takes back 60% of what that barrel paid, and the wipeout message says how much. On the first wave the lip, the barrel walls and the foam wait longer before they knock you off.
