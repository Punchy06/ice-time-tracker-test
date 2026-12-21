# ⏱ Ice Time Tracker

*Document designation: Customer-Facing (public)*

A simple app for timing hockey players' shifts during a game. Tap a player when they go on the ice and tap again when they come off. Each shift is timed from 0:00, and the app keeps a running total of each player's **time on ice (TOI)**.

It runs on Android phones and tablets (and in any modern browser), works **without a signal** once installed, and keeps all of your data **on your own device**.

---

## Install it

You need an internet connection the first time only.

**Android phone or tablet (recommended)**

1. Open **Chrome** and go to `https://Punchy06.github.io/ice-time-tracker/`
2. Tap the **⋮** menu, then **Install app** (on some phones, **Add to Home screen**).
3. Open **Ice Time** from your home screen.

**iPhone or iPad:** open the address in **Safari**, tap **Share**, then **Add to Home Screen**. (Built and tested for Android.)

---

## Time a game

1. On the **Games** tab, tap **+ New game**.
2. Enter the **opponent** and **date**.
3. Under **Players to time in this game**, tick the players you want. Tap **+ Add players** to add new ones. You can type several at once, separated by commas, for example `12, 7 Sam, 22`.
4. Tap **Start timing**.

### The timing screen

| Part of the screen | What it does |
|---|---|
| **P1 · P2 · P3 · OT** | The current period. Changing the period takes everyone off the ice. |
| **On ice 2 of 3** | How many players are being timed right now. |
| **⏸ Play stoppage** / **▶ Resume play** | Pauses every clock at a whistle, then carries on from the same time at the faceoff. See [Play stoppages](#play-stoppages). |
| **Player buttons** | Tap to put a player on the ice (the button turns **green** and the shift clock starts at 0:00). Tap again to take them off. |
| **TOI** | The player's total time on ice for this game, including the shift in progress. |
| **Off · rest 1:20** | How long a player has been off since their last shift. |
| **■ Stop all** | Takes everyone off and ends their shifts, for example at a full line change. For a whistle, use **Play stoppage** instead. |
| **↶ Undo** | Reverses the last tap. It names the tap, for example "Undo start #7". |
| **📄** | Game summary. |

**Rules**

- Up to **3 players** can be on the ice at once. To put a 4th player on, tap one of the others off first.
- Timers keep running if the screen turns off, you switch apps, or you go back to the game list. Games with players still on show **● ON ICE** in the list.
- The screen stays on while the timing screen is open.
- Time on ice counts only while play is going, as long as you tap **Play stoppage** at each whistle.

### Play stoppages

1. At the whistle, tap **⏸ Play stoppage**. Players on the ice turn **amber** and their clocks pause. Their shifts don't end.
2. When the puck drops, tap **▶ Resume play**. The same shifts carry on from where they paused.

You can change players during a stoppage. A player you tap off ends their shift. A player you tap on waits at 0:00 until play resumes. Someone tapped on and off in the same stoppage isn't counted as a shift.

If you change the period during a stoppage, the clocks stay paused, so you can put players on and tap **Resume play** at the opening faceoff.

---

## Game summary

Open a game and tap **📄**. For each player you get:

- **TOI**: total time on ice
- **Shifts**: number of shifts
- **Avg shift** and **Longest** shift
- TOI in **each period**

Tap **Share image** to send the summary as a picture, or **Print / PDF**.

### Fixing a shift

Forgot to tap a player off? In the game summary, **tap the player's row** to see each of their shifts, with the period, the time they went on and off, and the length.

- **Change length**: type the correct length, for example `0:45` (or just `45` for seconds). The time they went on stays the same and the time they came off moves. If the player is still on, saving a length takes them off.
- **Delete**: removes the shift and its time from their TOI.

The length is playing time, so stoppages aren't part of it. A shift can't be made longer than the play since it started, or long enough to run into the player's next shift.

---

## Players

The **Players** tab lists everyone with their season totals: games, total TOI, TOI per game, average shift and shifts per game.

- **+ Add players**: add one or several at once, separated by commas.
- **Rename**: change a name or number.
- **Remove**: hides the player from new games. Their ice time stays in past game summaries.

A jersey number is enough. For youth teams, **numbers are recommended over names**.

---

## Data

| Button | What you get |
|---|---|
| **Team name** | Shown on game summaries. |
| **Ice time by game (CSV)** | One row per player per game. Opens in Excel or Google Sheets. |
| **Shift-by-shift log (CSV)** | Every shift with its period, on/off times and length. The length leaves out stoppages, so it can be shorter than the gap between on and off. |
| **Full backup (.json)** | Everything: players and games. |
| **Restore from backup** | Replaces **all** data on this device with a backup file. |
| **Delete all games** | Removes every game. Players are kept. |

**Your data and privacy:** everything is stored only on the device where you entered it. Nothing is sent to a server. Data leaves your device only when you share a summary, an export or a backup. Removing the app or clearing Chrome's site data deletes your games, so **back up regularly**.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| A 4th player won't go on | Only 3 can be on at once. Tap one of the green players off first. |
| The clocks aren't moving | Play is stopped. Tap **▶ Resume play**. |
| Tapped the wrong player | Tap **↶ Undo**. |
| A player was left on by mistake | Open **📄 Game summary**, tap the player, and use **Change length** on that shift. See [Fixing a shift](#fixing-a-shift). |
| No **Install app** option | Make sure you're in Chrome (not an in-app browser), then reload the page. |
| The new version isn't showing | Open the app with a signal, close it fully, and open it again. |

---

## For maintainers: publishing changes

A plain web app (Progressive Web App) hosted free on **GitHub Pages**. There is no build step.

| File | Purpose |
|---|---|
| `index.html` | The whole app. |
| `sw.js` | Offline support. |
| `manifest.webmanifest` / `manifest-test.webmanifest` | App name, icon and install settings for the real and TEST versions. |
| `icons/` | `icon-*` for the real app and orange `test-*` for the TEST version. |

### TEST and real versions

The same files run as two separate apps:

| Repository | Address | Shows as |
|---|---|---|
| `ice-time-tracker-test` | `https://Punchy06.github.io/ice-time-tracker-test/` | **Ice TEST**: orange banner and icon, its own separate data |
| `ice-time-tracker` | `https://Punchy06.github.io/ice-time-tracker/` | **Ice Time**: the real app |

The app sees `test` in its address and switches to TEST mode by itself. Both versions can be installed side by side, and neither can see or change the other's data or offline files.

**One-time setup, for each repository:** create a **public** repository, upload the files (keeping the `icons` folder), then go to **Settings → Pages**, set **Source** to **Deploy from a branch**, **Branch** to **main**, **/ (root)**, and click **Save**.

### Publishing an update

1. In `sw.js`, raise the number in `const VERSION = 'vN';`.
2. **Test:** upload the changed files to **`ice-time-tracker-test`**, wait for the green ✓ on the **Actions** tab, and try the change in **Ice TEST**.
3. **Release:** upload **the same files** to **`ice-time-tracker`**.
