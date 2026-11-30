# REMAX Project Room: working notes

Read this first in any new session that touches the page.

- **Page:** `index.html`, published as the private artifact https://claude.ai/artifact/DxZh7SdcgsjHwEcvnnCShU (same URL since v1).
- **Base:** the dsp: experience project room. Same fonts (Hanken Grotesk, IBM Plex Mono), dark band, tabs, data block.
- **Naming:** write REMAX, never RE/MAX (client rebrand, Hanna, 27 Nov 2026). Notion page titles may still use the slash.
- **Audience:** Anastasia, managers, project team. Budgets and margin are fine here. No contractors.

## What a refresh may change
Only the data block at the top of the `<script>`: `REFRESHED`, `MONTHS`, `COST`, `TODOS`, `SOURCE_DONE`, `BOARD`, `ISSUES`, `UPDATES`, `CALLS`, `PEOPLE`, `LINKLIST`. Layout, styles and the `SITECHECK` / `WHO` / `MONTHLY` routines change only on request.

Rules: never invent. Change an item only when a source says so; otherwise list it for confirmation. Keep todo ids stable (`mine-*`, `wait-*`, `hanna-*`): ticks are keyed by id.

## Sources
| Section | Source |
|---|---|
| Hours (`MONTHS`) | Notion "REMAX Europe - Sitecare Tracking" → Used Hours Status |
| Board | Notion Project Tasks `collection://2e3aa4cf-4ca9-80f2-88db-000b3484a155`, later the new client board |
| To-dos, questions | Notion "My RE/MAX To-Dos", "Questions for Hanna (batch)" |
| Cost | Scoro project 568, Milutin's monthly charge. Sergio not counted (Hanna, 28 Nov). |
| Latest, calls | Gmail, Slack (#remax, #daily-sync, DMs), Google Calendar |

## Storage
Ticks: `localStorage` key `remax-room-v1` (migrates the v1 key `remax_dashboard_checklist_v1`), mirrored to the artifact db doc `state/ticks` with newest `t` winning. Site-check ticks are per ISO week, monthly routine per month.

## Loop for each change
Edit → syntax check + one screenshot (desktop and 400 px) → publish to the same URL → add a line to `CHANGELOG.md` → commit.
