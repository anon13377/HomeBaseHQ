# Home Base HQ · School Year Cleaning Missions

A static site for a two-kid household cleaning system (E, 5th grade · M, 3rd grade). Runs Monday through Friday during the school year. No build step, no dependencies, no backend, no tracking. Open `index.html` or drop it on GitHub Pages.

## Pages

| Page | What it is |
|---|---|
| `index.html` | The hub. Day tiles with live progress bars, today highlighted, week-at-a-glance table, links to everything. |
| `mon.html` … `fri.html` | **One page per weekday.** The room banner, that day's dishwasher rack assignment, both kids' checklists, a mission timer, Self ✓ / Verified ✓ buttons, and Friday's bonuses. |
| `doortest.html` | The Door Test spelled out: the five steps, what counts and what does not, why the number is 2. |
| `monthly.html` | Weekend jobs (laundry, garbage, recycling) and the monthly work, split across the Sundays of the month. The page works out which Sunday of the month it is and shows that block. |
| `everyday.html` | The zero-point daily routines: morning, after school, the after-dinner Kitchen Shutdown, and the 5-Minute Reset. |
| `mroom.html` | M's three zones, the Door Test, the Sleep Squad, the spot map, and 14 reference photos of the room after the reset. |
| `totedump.html` | The Friday ritual, the Lid Rule, the Maybe Box, the Rotation Tote, with its own 15-minute timer and a tote spinner. |
| `method.html` | The pro cleaning method, the dishwasher done right, color coded rags, and what never to use on what. |
| `validate.html` | The validation layer: three states, the Stranger Test, photo proof, the re-do policy, the Sunday audit. |
| `points.html` | A live day-by-day scoreboard for the week, point values, the screen-break rule, the weekly tiers, and the sheet hand-off. |
| `cards.html` | Seven print cards, one per page. Print on cardstock and laminate and they wipe clean with a dry erase marker. |
| `CHANGELOG.md` | Every shipped change, newest first, with rule changes called out. Read by the ClaudeOps dashboard. |
| `COUNCIL-…md` | The expert council session that produced this spec: the panel, the debates, the tiebreaks, the ranked agenda, and what was rejected. Read this to understand *why* anything is the way it is. |

## How the saving works

Checkboxes save to `localStorage` under the key `hbhq-v4`, per device. The Both/E/M toggle is stored separately as `hbhq-who` so it is not wiped weekly.

**The house week runs Sunday to Saturday, and the board clears itself every Sunday.** The stored blob carries the week's Sunday date (`W2026-08-30`); on load, if the current week does not match, the data is wiped and the stamp is updated. Nobody has to remember to reset anything. There is also a manual "Clear the week" button in the score bar on every page.

Points are shared across all pages, so E's and M's totals show the same numbers everywhere.

## The week

| Day | Zone of the Day | Mission 2 |
|---|---|---|
| Mon | Entry, both doors | E: room reset · M: Zone A, Sleep and Totes |
| Tue | Both bathrooms | E: desk and dresser · M: room quick reset |
| Wed | Living room | E: closet and drawers · M: Zone B, Desk and Dresser |
| Thu | Floors, whole house | E: the Stairs · M: room quick reset |
| Fri | Kitchen | Team: Zone C + Tote Dump |

The week runs **heaviest to lightest, so Friday is the easy day.**

**Hard time cap: M 15 minutes, E 20 minutes.** Anything that does not fit moves to the weekend or the Sunday blocks. **Missions happen before school.**

## What they clean with

**A microfiber cloth and the Rowe Casa all-purpose spray. That is the entire kit.** No second product of any kind, which removes the only genuinely dangerous mistake in household cleaning.

**Explicitly not kid jobs yet:** the stove and stovetop, the convection oven, any sink or faucet, toilets inside or out, the TV screen, putting food away after dinner. There is no vacuum for the stairs, so they get a broom and a dustpan brush, top step down.

## Whose list is it

The score bar carries a **Both / E only / M only** toggle. Pick a kid and every page shows only their half, progress bars included. It is stored separately from the weekly board (`hbhq-who`) so it survives the Monday reset, which lets each kid leave it set to their own name on their own device.

## The dishwasher alternates

Racks swap day to day, and loading after dinner is the opposite of what you unloaded that morning, so it evens out across the week with nobody keeping score. The assignment for the day prints at the top of every day page.

## The three rules that make it work

1. **The Lid Rule.** If the tote lid does not close, one more thing goes. The tote is the limit, so nobody has to argue. The child picks what leaves, never the adult.
2. **The Stranger Test.** Would someone who has never been in this room agree it is done, with no explanation? That is what "done" means.
3. **Points exist for two things only:** the two daily zone missions and the Friday bonuses. Everything else earns no points, and that is published so the negotiating stops before it starts.

## Safety rules that override everything else

- One product in the whole house: the all-purpose spray. Never mix it with anything.
- Never carry mop water between the kitchen and a bathroom.
- Nothing touches the TV screen. Not spray, not a cloth, nothing.
- If a job seems to need a different product, it is not a kid job. Leave it and tell a grown-up.

## Points

Missions are 20 each, 4 a day, so a clean week with no bonuses is **200 for each kid**. The Kitchen Closed bonus is +10 each per day. The Friday Tote Dump bonuses pay **both** kids because E does real support work (timer, walking the piles back, taking the GOES bag out). Photos are deliberately not a checkbox and not worth points. Every print card ends with the same instruction: write the day's points into the sheet and get a grown-up's initials, because the card wipes clean nightly and the board clears weekly. The Door Test streak is M's alone, since it is her room.

**Perfect week: E 340, M 390.** Tiers are 200 / 250 / 295 / 340, all reachable by both. If you change any bonus's `kid` field in `data.js`, re-check the tiers.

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

`WEEKEND` and `SUNDAY_BLOCKS` are also in `assets/data.js`, rendered by `monthly.html`. Original unedited photos are kept in `images/_originals/`.

## Publishing to GitHub Pages

```bash
cd HomeBaseHQ
git add -A && git commit -m "Update"
gh repo create HomeBaseHQ --public --source=. --push
```

Then Settings → Pages → Source `main`, folder `/ (root)`. Every path is relative, so it works unchanged at a subpath like `username.github.io/HomeBaseHQ/`.
