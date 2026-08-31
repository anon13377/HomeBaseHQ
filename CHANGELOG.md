# Changelog

Every change to Home Base HQ, newest first. Dates are the day the change shipped.

Format: one `##` heading per release, grouped as Added / Changed / Fixed / Removed.
Anything that changes what the kids are actually asked to do is called out as a
**rule change**, because those are the ones that need explaining at the table.

---

## 2026-08-30 v0.9 · Sink safety, glass rules, and the vacuum handoff

Reviewed by a five member council (cleaning operator, food service dish pit safety,
kids' room organizer, checklist reliability, child development). Log in
`COUNCIL-sink-and-vacuum-2026-08-30.md`.

### Added
- **Glass rules**, as a standing box above the Kitchen Shutdown rather than a numbered step: never clang two glasses together, never rinse a glass dish over another glass, one glass thing at a time, glass never buried under a pile of plates, a chipped glass goes to a grown-up.
- **Three hard stops**, all from the dish pit seat and all previously missing: never fill the sink or put a hand in water you cannot see the bottom of; if a glass breaks, hands out and water off and pick up nothing; if you see a knife in the sink, do not reach for it.
- **Drain catcher in before any water**, and emptied into the trash at the end.
- **Warm water, never all the way hot.** The dishwasher does the sanitising.
- A full sink section on How To Clean covering the same ground with the reasons.

### Changed
- **Rule change:** rinsing is now part of the routine. Scrape the chunks, then **use the faucet sprayer** to jet off what is stuck, holding the dish low and spraying straight down into the sink, never at an angle. The stop condition is explicit: **stop the second nothing is stuck, do not make it shiny.** A thin film is correct, the detergent needs something to grab.
- **Rule change:** each kid now vacuums **their own bedroom**, including under the bed. Previously E vacuumed both. Nobody vacuums somebody else's room.
- **Rule change:** nobody carries the vacuum up or down the stairs. Flat floors only, an adult moves it between levels.
- Thursday's "sweep both entries and both mats" cut. Monday is entry day and already does it, so it was duplicated work and it was what pushed M over her 15 minute cap once vacuuming was added.
- Kitchen Shutdown estimate is now 10 to 12 minutes, not "about 10". It gained two real steps.

### Fixed
- The glass rules were originally step 4, **after** the spraying step. Safety constraints now sit above the sequence, since they apply throughout it rather than at one point.
- Plain language pass: "flush" became "pushed all the way in", "squared" became "lined up straight", "the rim" became "the top edge", "latch side" became "the side where the handle is", "decor only" became "just for the decorations", "the risers" became "the tall part of the step". Named nouns the system defines (reset, tote, zone, streak, verified, Spot Map) were deliberately kept.

---

## 2026-08-30 v0.8 · Scoreboard and the sheet hand-off

### Added
- A live **day by day scoreboard** on the Points page: points earned over points possible, per kid, per day, with a week total row. Today's row is highlighted and each day links to its page.
- Every print card now ends with a **sheet hand-off** block: write the day's points into the sheet and get a grown-up's initials. The card wipes clean nightly and the board clears weekly, so the sheet is the only durable record.
- A "The sheet" explainer on the Points page covering why that step exists.

### Changed
- **Rule change:** the word "unpaid" is gone everywhere. Those routines now read "worth no points." Describing the points instead of implying a wage.
- Sleep Squad is now M's language only. E's bed instruction is generic, and the explainer moved off the shared Every Day page onto M's Room.
- M's bedroom door card compacted so it fits one printed page.

### Fixed
- An unescaped apostrophe in `THIS WEEK'S SUNDAY` was breaking `monthly.html`'s script entirely, rendering the page blank. Every inline script block on every page is now syntax checked, not just the shared assets.

---

## 2026-08-30 v0.7 · STRANGE, cooking placeholder

### Added
- The Stranger Test now spells itself: **S T R A N G E**, seven checks (Surfaces bare, Trash out, Right spot, All the way shut, Nothing on the floor, Give it a wipe, Eyes from the doorway). The seven fuzzy word definitions stay underneath as the glossary.
- A **Coming later** block naming helping with cooking, plus the stove, convection oven, sinks and toilets. Linked from both "not yours yet" boxes so there is one place jobs graduate from.

### Changed
- **Rule change:** photo proof came off every checkbox and out of the point table. It survives only as optional guidance worth nothing. A check nobody reviews costs kid time for no gain.
- Weekly tiers retuned to 200 / 250 / 295 / 340 after the photo bonus was removed. E maxes at 340, M at 390.
- Dishwasher never list: nonstick pans out, **the big insulated tumblers** called out specifically.
- Past Sundays on the monthly page now dim and read "done." A 5th Sunday shows next month's rotation, since the current month's is already finished.

---

## 2026-08-30 v0.6 · Audit fixes

Three parallel audits ran against the site: logic and math, content consistency, and writing plus print layout. Findings applied:

### Fixed
- **Blocker:** E could never reach three of the four weekly tiers. Her ceiling was 275 against a 400 point top tier because every Friday bonus was flagged M only. The Tote Dump bonuses are now team, since E runs the timer, walks the "lives somewhere else" pile back, and takes the GOES bag to the car.
- **Blocker:** the Friday bonus block was wrapped M only, so in E only mode she could not check the team bonus and silently capped at 250. Each bonus is now wrapped by its actual owner.
- **Blocker:** `monthly.html` mixed today's month with the week's Sunday's month. Any week straddling a month boundary contradicted itself on screen. All dates now derive from the week's Sunday.
- **Blocker:** `doortest.html` still taught the removed tape X mechanic.
- Thursday's timer defaulted to 20 minutes while the highlighted preset said 15.
- Site copy said the board clears Monday; the code clears Sunday. Copy corrected.
- Kitchen Shutdown steps and the M only nav links now respond to the E/M filter.
- `localStorage` guarded against a non object value.
- Three card only clauses promoted into `data.js` so the pages and the cards agree.

---

## 2026-08-30 v0.5 · Sunday calendar and photo edits

### Changed
- **Rule change:** the house week now runs **Sunday to Saturday** and the board clears Sunday, matching how the family already counts weeks. Was ISO Monday start.
- **Rule change:** the Door Test posture is now "stand in the doorway, left shoulder to the latch side of the frame." The tape X on the floor is gone.
- Monthly work split across the Sundays of each month instead of landing in one block: 1st Sunday bedroom deep pass, 2nd baseboards and vents, 3rd cabinet fronts and windowsills, 4th trash cans, 5th catch up. The page works out which Sunday it is, so it keeps working every month with no edits.
- Microwave replaced with **convection oven** in the not yours yet list.
- Removed the "racing the bus" framing, since the kids get driven to school.
- "NOT LIKE THIS" reference photos got a thick red border and a badge.

### Fixed
- Reference photos edited: the shirt removed from the under dresser and door test view shots, the open drawer sliver cropped out, and the pink item by the floor vent patched with tone matched carpet. Originals kept in `images/_originals/`.
- The E only filter was still showing M's Door Test row.

### Added
- `doortest.html`, a dedicated page: the five steps, what counts and what does not, and why the number is 2.
- `monthly.html` for weekend and Sunday work.
- Answer to "when does the room get vacuumed" surfaced on M's Room. It is Thursday, and E does it.

---

## 2026-08-30 v0.4 · Scope trim and new week order

### Changed
- **Rule change:** the week reordered heaviest to lightest so **Friday is the easy day**. Mon entry, Tue bathrooms, Wed living room, Thu floors and stairs, Fri kitchen.
- **Rule change:** missions moved back to **before school**.
- **Rule change:** one product in the whole house, a microfiber cloth and the Rowe Casa all purpose spray. Nothing else.
- Entry now covers the garage door **and** the front door.
- Kitchen is three counters, the island, the table, the trash and the floor.
- Bathrooms are pick up, toothbrushes away, towels, sweep, and both bathroom trashes.
- Stairs once a week, broom and dustpan brush, no vacuum available.
- Dishwasher racks alternate daily, and the after dinner load is the opposite of that morning's unload.
- Screen break simplified to 40 points plus homework done equals 30 minutes.

### Removed
- **Rule change:** stove and stovetop, microwave, sinks and faucets, all toilet cleaning, TV screen wiping, sharp knife handling, living room trash, and every chemical spray in the kitchen and bathroom. All moved to a "not yours yet" list.
- The grown ups only page and the age step section.

### Added
- A **Both / E only / M only** filter that follows across every page and survives the weekly reset.
- The room banner at the top of each day page.
- Kitchen Shutdown checkboxes moved inline onto each step.

---

## 2026-08-30 v0.3 · Multi page site

### Added
- Restructured from one long file into a proper site: a hub with day tiles and live progress bars, one page per weekday, plus everyday, mroom, totedump, method, validate and points pages.
- Shared `assets/style.css`, `assets/data.js` and `assets/app.js`. **All weekday task content lives in the `DAYS` array in `data.js`** and every page renders from it.
- Checkboxes persist to `localStorage` and the board auto clears each week.

---

## 2026-08-30 v0.2 · Council reconciliation

### Added
- Ran a five member expert council (three cleaning backgrounds, one efficiency and checklist reliability, one child behavior) over three loops to reconcile the research into a shippable spec. Session log kept in `COUNCIL-cleaning-system-2026-08-30.md`, including every disagreement, the tiebreak, and what was rejected.
- The validation layer: three states per mission, the Stranger Test, a corrective rather than punitive redo policy, and a weekly audit.
- The after dinner Kitchen Shutdown.

### Changed
- Hard time caps introduced: M 15 minutes, E 20 minutes. Anything that does not fit moves to the weekend or the monthly tier.
- Sleep Squad set at five stuffies, a deliberate deviation from the clinical two to three, chosen for compliance and framed as a promotion rather than a removal.
- Under bed totes kept per the household constraint, with a monthly pull and vacuum as the mitigation. The organizer seat dissented and wanted them gone; the dissent is recorded.

---

## 2026-08-30 v0.1 · First build

### Added
- Initial school year cleaning system, replacing the summer learning kit.
- Mon to Fri zone rotation so every area of the house is hit weekly.
- M's bedroom split into three zones across the week, with reference photos pulled from the iCloud reset album.
- The Tote Dump and the **Lid Rule**: if the lid does not close, one more thing goes, and the child picks what leaves.
- The daily Door Test.
- Seven print cards sized for cardstock and lamination.
