# Home Base HQ · School Year Cleaning Missions

A static site for a two-kid household cleaning system (E, 5th grade · M, 3rd grade). Runs Monday through Friday during the school year. No build step, no dependencies, no backend, no tracking. Open `index.html` or drop it on GitHub Pages.

## Pages

| Page | What it is |
|---|---|
| `index.html` | The hub. Day tiles with live progress bars, today highlighted, week-at-a-glance table, links to everything. |
| `mon.html` … `fri.html` | **One page per weekday.** Both kids' full checklists for that day, a mission timer, Self ✓ and Verified ✓ buttons, and Friday's bonuses. |
| `everyday.html` | The unpaid daily routines: morning, after school, the after-dinner Kitchen Shutdown, and the 5-Minute Reset. |
| `mroom.html` | M's three zones, the Door Test, the Sleep Squad, the spot map, and 14 reference photos of the room after the reset. |
| `totedump.html` | The Friday ritual, the Lid Rule, the Maybe Box, the Rotation Tote, with its own 15-minute timer and a tote spinner. |
| `method.html` | The pro cleaning method, the dishwasher done right, color coded rags, and what never to use on what. |
| `validate.html` | The validation layer: three states, the Stranger Test, photo proof, the re-do policy, the Sunday audit. |
| `points.html` | Point values, break thresholds, weekly tiers, the monthly first-Saturday block, and grown-up-only jobs. |
| `cards.html` | Seven print cards, one per page. Print on cardstock and laminate and they wipe clean with a dry erase marker. |
| `COUNCIL-…md` | The expert council session that produced this spec: the panel, the debates, the tiebreaks, the ranked agenda, and what was rejected. Read this to understand *why* anything is the way it is. |

## How the saving works

Checkboxes save to `localStorage` under the key `hbhq-v3`, per device.

**The board clears itself every Monday.** The stored blob carries an ISO week stamp (`2026-W36`); on load, if the current week does not match, the data is wiped and the stamp is updated. Nobody has to remember to reset anything. There is also a manual "Clear the week" button in the score bar on every page.

Points are shared across all pages, so E's and M's totals show the same numbers everywhere.

## The week

| Day | Zone of the Day | Mission 2 |
|---|---|---|
| Mon | Kitchen | E: room reset · M: Zone A, Sleep and Totes |
| Tue | Bathroom | E: Stairs · M: Trash round and entry hooks |
| Wed | Living room | E: desk and dresser · M: Zone B, Desk and Dresser |
| Thu | Garage door entry | E: closet and drawers · M: Stair Sweep, no vacuum |
| Fri | Floors | Team: Zone C + Tote Dump |

**Hard time cap: M 15 minutes, E 20 minutes.** Anything that does not fit moves to the first-Saturday monthly block or to an adult. Missions happen **after school**, never before it.

## The three rules that make it work

1. **The Lid Rule.** If the tote lid does not close, one more thing goes. The tote is the limit, so nobody has to argue. The child picks what leaves, never the adult.
2. **The Stranger Test.** Would someone who has never been in this room agree it is done, with no explanation? That is what "done" means.
3. **Points exist for two things only:** the two daily zone missions and the Friday bonuses. Everything else is unpaid, and that is published so the negotiating stops before it starts.

## Safety rules that override everything else

- One cleaning product per room. Never two. Never bleach for a kid.
- Sharp knives are adults only, in and out of the dishwasher.
- No child carries the heavy corded vacuum on the stairs. Cordless stick only, or an adult. M does not vacuum stairs at all.
- Never carry mop water between the kitchen and the bathroom.
- Never glass cleaner on a TV screen.

## Validation

Every mission has three states: **not done → Self ✓ → Verified ✓**.

- **E (11):** self-check is enough, points land on Self ✓, one random parent audit a week.
- **M (8):** parent verifies, points land on Verified ✓. Developmental, not distrust.
- **No sibling ever inspects the other.** Adds conflict, does not improve compliance.
- **A failed check is a work order, not a verdict.** First miss costs no points and no streak. Same item failing three weeks running means the task is written wrong and gets rewritten.
- `validate.html` also states, in advance, the four ways this system would be considered failing.

## Editing it

**All weekday task content lives in one file: `assets/data.js`.** Edit the `DAYS` array and the day pages, the hub progress bars, and the point math all follow automatically. `assets/app.js` holds storage, the weekly reset, rendering, and the timer. `assets/style.css` holds everything visual.

The print cards in `cards.html` are hand-laid-out HTML on purpose, so they can be tuned for paper independently of the screen. **If you change a task, change it in both places.**

To force a clean slate for everyone, bump the `KEY` constant at the top of `assets/app.js`.

## Publishing to GitHub Pages

```bash
cd HomeBaseHQ
git add -A && git commit -m "Update"
gh repo create HomeBaseHQ --public --source=. --push
```

Then Settings → Pages → Source `main`, folder `/ (root)`. Every path is relative, so it works unchanged at a subpath like `username.github.io/HomeBaseHQ/`.
