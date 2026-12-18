# REMAX project room: working notes for Claude

## How to work (Anastasia's request, 11 Dec 2026)
- Start each new task in a fresh session with little context. Don't carry a long thread forward; read only the files and records the task needs.
- Hand broad reads, searches and research to subagents or child sessions, and keep only their conclusions in the main thread.
- Before a long or multi-agent run, state the plan and rough size, then wait for a go-ahead.

## Where things live
- Room: `index.html`, published at https://claude.ai/artifact/DxZh7SdcgsjHwEcvnnCShU. Hours, money and private notes are in its database document `private/room` (editors only).
- Hours: before logging or judging any hours, read `tracking.rules` in `private/room`. Real hours go into the room's `entries`; Notion's Retainer hours gets client hours only (internal cost ÷ €34: Milutin ×25/34, Anastasia ×17.50/34, Sergio ×25/34 notional). Months over 15 h draw on the same year's unused hours (cap 180 h a year). Milutin reports his hours weekly in Slack (no Scoro account). Change history is in `CHANGELOG.md` and the design rules in `UI-KIT.md`.
- Notion is the source of truth. "RE/MAX ↔ Weather — Task Board" sits on the "REMAX Europe - Sitecare Tracking" page and is client-facing: "Visibility = Internal only" hides a task from REMAX. The "Retainer hours" database (client hours only) sits on "Used Hours Status". Re-fetch the Sitecare page before writing to Notion.
- Weekly Sitecare report card: `weekly-card/card.html` (chosen by Chris, 14 Dec), one JSON per week, rendered with `weekly-card/render.js`. Each Monday: card for the week before from the board and Retainer hours, then a Gmail draft with the card inline (never sent). `card-website.html` is the unused website-style variant.

## Rules
- Write "REMAX", never "RE/MAX".
- Never send email, Slack or client comments. Drafts only, and only when asked.
- Client-facing material never shows internal names, rates, real hours or Internal-only tasks.
- Never put the TW wave icon next to the wordmark: wordmark in the header, wave centred in the footer (or left out).
- Licensed fonts and design-system photos never go in the repo.
- Don't duplicate what already exists in Notion. Don't delete without confirmation.
