# REMAX Project Room: working notes

Read this first in any new session that touches the page.

- **Page:** `index.html`, published as the private artifact https://claude.ai/artifact/DxZh7SdcgsjHwEcvnnCShU (same URL since v1).
- **Look:** The Weather design system (artifact https://claude.ai/artifact/8E5875HvXqxxQKdYHX5xQA). Monochrome white and ink, square corners, no shadows, one theme. Big Caslon for the statement and big numbers, Museo Sans for the rest. Underlined text links with an arrow.
- **Fonts:** licensed, internal only. Not in this repo. They are copied into the artifact at publish time from the design-system artifact (`project/fonts/...` → `fonts/...`). Fallbacks: Inter, Libre Caslon Display.
- **Overview stays short:** one statement, four figures, max four "Next up" rows. Everything else lives on the other tabs.
- **Naming:** write REMAX, never RE/MAX (client rebrand, Hanna, 27 Nov 2026). Notion page titles may still use the slash.
- **Audience:** Anastasia's personal room (managers optional). Was shared with the organization. Developers see the board, site check, waiting list and account info. Hours, money, Anastasia's own to-dos, questions for Hanna and the monthly routine live in db doc `private/room` (rule: read and write at editor level), so only Anastasia and people she gives edit access see them. Never put money, rates or notes about people into the page source.

## Board
Retired 2 Dec. The task board lives in Notion: "RE/MAX ↔ Weather — Task Board" (`collection://428aa4cf-4ca9-819b-b0e0-000b1826960e`, inline on Sitecare Tracking, client-facing). The old Project Tasks database is archived ("Archived Board (pre-Dec 2026)"); never add to it. Always re-fetch the Sitecare Tracking page before writing. Property `Visibility`: "Internal only" for tasks REMAX shouldn't see, empty = client-visible. Views: "Team board" (all, cards show Assignee not Requested by) and "Client view" (filters out internal). Views don't restrict access: anyone with access to the database can open any view. The room links to it. Old `board` docs remain in the db, unused.

## Colour
Ink and white first. Butter yellow (`--sun`, brand kournikova) for attention. Priority: High tomato, Medium yellow, Low French gray. Lanes: To Do gray, In Progress yellow, On Hold cool gray, In Development sky, Ready for Release chlorine, Deployed ink.

## What a refresh may change
Public data block at the top of the `<script>`: `REFRESHED`, `WAITING`, `ISSUES`, `UPDATES`, `SITE_RESULTS`, `CALLS`, `PEOPLE`, `LINKLIST`. Private data: db `private/room` (retainer, months, scoro, cost, mine, hanna, sourceDone, monthly). Board: db `board`. Layout, styles and the `SITECHECK` / `WHO` / `MONTHLY` routines change only on request.

Rules: never invent. Change an item only when a source says so; otherwise list it for confirmation. Keep todo ids stable (`mine-*`, `wait-*`, `hanna-*`): ticks are keyed by id.

## Sources
| Section | Source |
|---|---|
| Client hours (`months` in private/room) | Notion page "Used Hours Status" (428aa4cf4ca981e5a4f2d980b6c0a564) under Sitecare Tracking |
| Team time (`SCORO`) | Scoro project 568 time entries (PM time only; dev time is not in Scoro) |
| Board | Notion "RE/MAX ↔ Weather — Task Board" `collection://428aa4cf-4ca9-819b-b0e0-000b1826960e` (fields: Task, Status lanes, Priority, Department, Requested by, Assignee, Notes, Due Date) |
| To-dos, questions | Notion "My RE/MAX To-Dos", "Questions for Hanna (batch)" |
| Cost | Scoro project 568, Milutin's monthly charge. Sergio not counted (Hanna, 28 Nov). |
| Latest, calls | Gmail, Slack (#remax, #daily-sync, DMs), Google Calendar |

## Storage
Ticks: `localStorage` key `remax-room-v1` (migrates the v1 key `remax_dashboard_checklist_v1`), mirrored to the artifact db doc `state/ticks` with newest `t` winning. Site-check ticks are per ISO week, monthly routine per month.

## Loop for each change
Edit → syntax check + one screenshot (fonts copied locally for the preview) (desktop and 400 px) → publish to the same URL → add a line to `CHANGELOG.md` → commit.

## Site QA
Weekly write-up: a Notion page "REMAX // QA <date>" under Sitecare Tracking, in the DSP QA format (Critical / Major / Minor / Decisions / Not checked / Passed; owner tags Dev, REMAX, Decision). Each fix gets a Task Board entry linked from its item; update an existing task instead of adding a duplicate. The board is client-facing, so keep task text client-appropriate. Set `SITE_RESULTS.notion` to the latest page.
remax.eu and staging2 sit behind a Cloudflare challenge that blocks cloud sessions. Run the checklist from Anastasia's own browser (Claude in Chrome) and paste the results back.

## Retainer hours chart (Notion)
Database "Retainer hours" (`collection://433aa4cf-4ca9-8131-b696-000b4fb981db`) on the Used Hours Status page. One row per piece of work: Entry (client-facing name, "Area: what was done"), Date, Hours, Work type (Development / Project management & QA / SEO & GEO / All work), Board task (RMX IDs), Type. No people's names. Past months are single "Monthly total" rows. Sources: Scoro (Anastasia), Milutin's reported hours; Scoro stays internal. Views: This month (column by day), Used this month (number), Per month (column by Month formula). The two monthly views filter Date >= first of the month; the API can't set a relative "this month" filter.

## Client hours conversion
Client hour = internal cost ÷ (fee × 40% ÷ 15) = internal cost ÷ €34 (fee €1,275). Rates live in private/room `rates` (Anastasia €17.50, Milutin €25 from Dec 2026, was €14.50, Chris to confirm; Sergio flat rate but billable (Hanna, 11 Dec): `flat` map factor 0.7353 = notional €25 ÷ €34, no real internal cost). Internal entries live in private/room `entries` and the Hours tab converts them. Only client hours (2 decimals) go into Notion Retainer hours. Coordination and QA count as client work.
Planned entries (`planned: true`) project the month; carry-over = unused client hours from earlier months of the same year (Jan–Nov 2026: 17 h); resets every January.
The agreed rules live in private/room `tracking` (rules + open items) and show at the top of the Hours tab. Read them before updating hours.

## Weekly email to REMAX
Every Monday, covering the week before. `WEEKLY` in the public data block, newest first: week, date, range, to, subject, body. Under 150 words: Done / In progress / Next week / month's client hours. Only client-visible work, no internal names, no tasks marked Internal only. Use the task board's names; never describe work as fixing what should have been right from the start (e.g. "semantic structure optimisation", not "added the H1"). Same rule for Retainer hours entry names. Sources: Task Board changes that week, QA page, Retainer hours. Anastasia ticks "Sent" (todo id wk-<week>). Claude drafts, never sends.

## Weekly card
`weekly-card/card.html` is the template (1080×1350), in the style of theweather.agency. Frame from the SocialPost component: underlined label top centre, TW zigzag icon bottom centre, no wordmark. Body: blocks with a label in a left column (190px) and content on the right, separated by 1.5px ink rules (#1C181A); list rows inside a block use 1px ink rules, like the awards list on the site. First block is a Statement: one Big Caslon sentence (56px) with two InlinePhotos between words (1.44×0.93em, square corners), chosen from the design system's Website photos to echo the week's work. Colour comes from those photos only. Hours: Libre Caslon number, a 6px ink meter on a light track, rows per work type. No digits in the Big Caslon statement (old-style figures); dates go in the label. One JSON per week in `weekly-card/<week>.json` (`statement` is a list of strings and `{photo: <DS asset id>, alt}`). Render: `node weekly-card/render.js weekly-card/<week>.json cards/<week>.png <fontsDir> <photosDir>` (fontsDir = Museo Sans 300/500, Big Caslon Regular, Libre Caslon Display; photosDir = `<asset id>.jpg` files read from the design system artifact; both licensed, never committed). Publish the PNG with the room as `cards/<week>.png`, set `card` and `gmail` on the WEEKLY entry, and create a Gmail draft with the PNG inline (cid:att0) plus a plain-text fallback. Never send.
