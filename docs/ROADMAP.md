# Development roadmap

Simplicity remains the primary goal: department workspaces for sharing and tracking during an incident. No publishing or general approval workflow is planned. County GIS and ReadyLaPlata are read-only map layers.

## Completed — Issue and Activity, and photos that carry their report, 2026-12-30

- Two starting buttons in every workspace, Issue and Activity, with types and flags inside. Every department can start a road or other issue. Simple / Detailed was removed.
- Crew photos save to the device with the place, time, and report inside; Road & Bridge and OEM can add emailed photos to a road issue and have the details read from the file.
- Before field use: try it on real phones over HTTPS. Saving to an iPhone's photo library with no press at all would need a native app or Survey123 / Field Maps.

## Completed — EOC dashboard, 2026-12-30

- Read-only TV view of the same records for OEM. Showing it on a TV run by a different computer needs shared storage and sign-in, which do not exist yet.

## Completed — Incident page and Simple view, 2026-12-22

- Incident tab (moved to a button beside Tutorial 2026-12-30; OEM and DECC both run it): start, raise or lower the activation level (Monitor, Partial activation, Full activation), and close incidents. Each step is an OEM log entry with Undo; the OEM log form no longer offers incident types.
- Simple / Detailed toggle beside Tutorial (removed 2026-12-30). Reworked the same day: Simple keeps every function but lays it out as one always-open log box plus big picture buttons, with the map press choosing the spot; cards keep every action. Dates, Export, the map tool strip, and the other pages are Detailed only.
- Possible next: show the active incidents and their levels at the top of Activity.

## Completed — Open and last 24 hours, and the filter row, 2026-12-20

- Replaced Since incident start (confusing with overlapping incidents) with Open and last 24 hours: everything still open plus anything logged or changed in the last day. Not tied to any incident; Incident start and end remain bookmarks in Dates.
- The counts and the tools (Dates, Open and last 24 hours, Export, department log) are on separate rows, so the department button is no longer cramped.
- Possible next: let Export and Print summary follow it too (they follow Dates now).

## Completed — blank test incident, 2026-12-20

- + New under Test incident starts a blank test incident; the one it replaces can be brought back once.

## Completed — Critical in six groups, and what is near a record, 2026-12-20

- Critical layers folded into six groups that open in place; churches, paging and microwave towers, transmission towers, and city-owned sites were dropped.
- Pressing an activity or its pin on Critical lists the infrastructure inside its zone or within ¼, ½, or 1 mile.

## Completed — zones only on the Zone page, centered names, Critical, 2026-12-20

- Zones are drawn and reshaped only on the Zone page; Activity follows them, changes status, accepts requests, and marks an alert sent.
- Zone pins and names sit in the middle of each outline.
- Every active zone card says Alert sent with the time, or No alert sent.
- Critical tab: county critical infrastructure (read only) beside the current activity, with OEM GeoJSON and CSV import kept in this browser.

## Proposed — Critical next steps

- Show the Near summary on the card in Activity too, if it proves useful on Critical.
- Shared imports once there is hosting and shared storage (imports are per browser now). Atmos and LPEA could provide their own layers or services.
- Esri shapefile or feature-service URL import.

## Completed — zone checks, new numbers, alert sent, 2026-12-20

- Double-click finishes a zone outline (Zone page).
- Saving or posting a zone shows a check first; new and reshaped zones get the next unused number, which can be changed.
- Split no longer renames the other part by editing one shared name.
- Mark alert sent on zones.

## Completed — tool strip at the pressed spot, and Undo, 2026-12-20

- Pressing an empty spot opens the left map tool strip there instead of a popup, showing group names and a close button; the next tool starts at that spot.
- Undo after accepting, assigning, or reassigning a request, Track as issue, Edit details, a location change, an update, a contact, and road line changes.

## Completed — map press and Remove pin, 2026-12-20

- Pressing an empty spot on the map offers everything the workspace can start there (its reports, map tools, and drawing an evacuation zone or road mark from that spot); with a report open it moves the pin.
- Remove pin is a red × inside the Location box.

## Completed — account names, 2026-12-20

- Create evacuation zone on a message opens the Zone page and links the message on save.
- Accounts for every workspace given by the owner; Viewer has no name.
- Accounts are written First L. (Department). OEM has Matthew R., Ben R., and Rob F., chosen in the workspace picker. Older demo names are shown as the new ones without changing saved records.

## Completed — who has a request, pin list marks, Public view toggle, 2026-12-20

- A request names the account that accepted it, and the one that completed it, on the card and pin for everyone.
- A shared pin's list marks the rows that are Urgent or Public. Public view is an on/off button.
- Built and removed the same day at the owner's request: alert areas on the Zone page (buffers on rivers and roads, countywide), and assigning a request to a named person.

Still open: names are the demo users in the permissions table; there is no sign-in, so whoever opens a workspace is its first person.

## Completed — LPCAlert as a writing page, and public marks, 2026-12-20

- The LPCAlert page no longer drafts messages. It is a place to write, with the map, nearby streets, reminders, and an IPAWS settings guide.
- Public issues have a tag, a mark on their pin, and a count.

## Completed — Zone page, LPCAlert page, and Regroup link, 2026-12-20

- OEM edits zones on their own page, with the tools of the county's zone editor. The records are the same ones in Activity.
- OEM drafts LPCAlerts and IPAWS wording, and copies it into Regroup (the drafting has since been replaced, above).
- Urgent and Public no longer look already on.

Not started, and needs the owner's decision: saving zones to the county's live layer (needs an ArcGIS sign-in), and sending alerts from here.

## Completed — public map and map tools, 2026-12-20

- Public view on every map. (A GIS workspace was built and removed the same day at the owner's request.)
- Public on/off button: OEM on every issue, Road & Bridge on road issues. The public map follows the record. (A review page with two maps was built first and replaced the same day.)
- Each workspace has its own map tools, grouped, on a narrow strip that opens on hover. The pointer has a clear Select state.
- Public button on the forms that start an issue; clearer Urgent and Public buttons; Remove pin clears the address.
- Key choices, location, and Urgent come before the message in every report.
- POD is its own activity type and map tool, and the only place supplies are picked. Check-in location has a map tool.
- Activity cards are flat rows with more space, firmer lines, bold titles, and shaded section headings.

Not started, and needs the owner's decision: sending public items to ReadyLaPlata or a county GIS layer.

## Completed — forms, attachments, compact cards, zone and point tools, 2026-12-20

- The forms say what is sent, what is waiting, and that it sends by itself; they check that the site answers.
- Photos and video show on cards, the map, and in the history, and enlarge in place.
- Shorter cards; Action required under the counts.
- Evac zone (Incident, Zone, Active, Status) and Mark road split into Stretch and Point.

Still needed for real use: hosting and shared storage, so photos and reports from a phone reach other devices.

## Completed — delete and restore, 2026-12-19

- OEM can delete an issue, report, message, or single entry. It leaves the map and is kept, with who, when, and why.

## Completed — marked roads as activities, 2026-12-19

- Mark road posts a road issue with its name, status, and place filled in.
- Road issues about the same problem can be grouped on one card by hand.

## Completed — tutorial, 2026-12-19

- One walkthrough of 40 steps at the top of the page, on practice records that are never saved, with permissions for each workspace.
- The page dims around the part being taught, and labeled arrows point at each thing to press.

## Completed — records picked on the map, 2026-12-19

- Pressing a record on the map brings its card to the front, over the list, with its actions showing.

## Completed — calmer evacuation pins, 2026-12-19

- Evacuation zones use small word pins (GO, SET, SHELTER, ACCESS, PLAN, CLEAR) instead of flags, with the county zone name (JUN-1) when zoomed in.
- Dates and Export are highlighted with an × while open.

## Completed — end pins, vertical tools, and Crisis Track, 2026-12-19

- Pins at both ends of a marked stretch open its issue.
- Map tools are stacked vertically.
- Road issues export in the Crisis Track import format. A real import still needs to be tried.

## Completed — road stretches and approval location, 2026-12-19

- Mark road draws closed or restricted stretches along county roads.
- Approving a field report with no map location asks for one.

## Next to decide — Survey123 or Field Maps for crews

The owner has an ArcGIS Online license for testing. [A trial form](../survey123/README.md) is ready to publish. Nothing is connected to this app.

## Completed — offline forms, clearer counts, and the log filter, 2026-12-19

- The test forms open and save reports without a signal, then send them. See [field process](FIELD_REPORTS.md).
- Other active issues became Shelters and supplies, and Calls and incidents. Road hazards moved in with road closures.
- The department log keeps requests and field reports that still need that department.

## Completed — in-app camera, map focus, separate road issues, IMT names, and contacts, 2026-12-19

- The crew form takes its own photos and video, and will not send them without a location.
- Pressing a card moves the map to it and rings its pin.
- Every road problem is its own numbered issue.
- The message form is for the IMT and shows the sender's name.
- People named in a record can be added to the Address Book.

## Completed — any-pin hover, less typing, crew approval, and test forms, 2026-12-19

- Resting a mouse on any pin shows its record.
- Nothing has to be typed when the choices already say it.
- Crew reports are approved or rejected in one press.
- IMT message and Road crew report, with photos, video, and coordinates, for testing.
- Next, when wanted: hosting, shared storage, file storage, and spam protection, so the form links work from other devices.

## Completed — link rules, hover list, and repeated text, 2026-12-19

- Links are suggested only for the same subject at the same place, named in the message.
- Resting a mouse on a shared pin lists its records. Cards no longer repeat their status, name, or services.

## Completed — map priorities, symbols, and labels, 2026-12-19

- The most serious record leads a shared pin, with marks for field reports, open requests, and urgent.
- Fire, crash, and utility pictures; evacuation labels beside their zones; the map opens on what is active.
- Matching assigned requests stay on top while a search or count is on.

Before real use: remove the Test incident bar and drills.

## Completed — one card per place, 2026-12-18

- Services on shelters and facilities, with Full applying to the shelter only.
- Short place names, and a nudge to the open place before a second one is created.
- Link list split into Likely match and Other open issues.
- One numbered map pin per place.

## Completed — branding, values at risk, FEMA forms, CSV, Address Book, 2026-12-18

- Link choices that say what each issue is; OEM Supplies tag; LPC OEM OIS header with the county logo.
- Shelter and facility statuses: Open, Full, Standby, Closed.
- Titles that say what, name, and where; optional Name on shelters, facilities, staging areas, and other issues.
- Clearer log button; Activity and Address Book tabs.
- Building value at risk in each evacuation zone, from the county parcel field IMPACT.
- ICS 201, 205A, 209, 213, 213RR, and 214 as fillable, printable pages; four CSV files.
- Address Book with import for OEM and export for everyone.

To decide or confirm: where mobile home values are kept, since the parks in the sample show little or no IMPACT; whether the State wants ICS 209 on its own form; who should see contact phone numbers once there is real sign-in. Ideas not started: filling the official FEMA PDF files; recording people evacuated and sheltered so ICS 209 block 31 can be filled.

## Completed — action colors, evacuation outlines, measuring, 2026-12-18

- One color per action group, with separate boxes for options and forms.
- Evacuation outlines linked to their records, using live county zones where they cover the pin; county address and parcel counts.
- Distance, area, and radius measuring.

Confirm with GIS: which zone names match which parks, and whether layer 0 (addresses) and layer 5 (parcels) are the right sources for counts.

## Completed — review changes, 2026-12-18

- Caller and location fields open on a call; Map button on phones; GO first; forgiving search; Not on map; Closed or restricted roads; stacked evacuation pins; Print summary.
- Fewer demands: an issue can start without a location, and Submit never needs a second press.

Declined by the owner, to keep this a flexible sharing tool: asking who should help before a call posts, changing who is suggested for stranded callers, showing request wait times, and an OEM list of unaccepted requests.

## Completed — clear updates, urgent toggle, dark mode, 2026-12-18

- Cards separate the initial entry from the latest exact change; Urgent on every update form.
- Dark mode; evacuation pins that name their status; 911 shown as DECC; Dates turns off from its own button.

## Completed — incident dates, county layers, clearer actions, 2026-12-18

- Incident start and end as OEM log entries, with a date range filter; incident tagging and the incident bar removed.
- County GIS and live ReadyLaPlata layers; matching status words and colors.
- A picture and a plain sentence on every card action.

Ideas not started: link OIS zones and closures to the county's own records; warn when a closure here and the county's live closure disagree; stream gauge readings; export a date range. For the county to check: two zones (JUN-1 and LPA-1) are marked live with status Planning and no incident name.

## Completed — incidents (since replaced), map layers, flood sample, 2026-12-18

- OEM-named incidents, day-to-day mode, and incident scope on the feed, counts, and map.
- Topo and satellite backgrounds, live NWS radar, and unvalidated field reports on every map.
- October–November 2026 flood sample from public sources; separate caller name and phone; sender and receiver in records.

Idea not started: have county staff check the sample against county records.

## Completed — terminology and action groups, 2026-12-18

- Every label reviewed by department; names follow [Terminology](TERMINOLOGY.md).
- Status and situation in one form; crew validation in its own group.

## Completed — one activity window and tiered menus, 2026-12-18

- One New activity button per department, set to its usual report, with Undo.
- Card actions grouped into menus that open in place; resting cards show only the next step.
- Small, quiet icons on buttons, counts, and the map.

## Completed — symbols and triggers, 2026-12-18 (single button row since replaced)

- Removed all dialogs, folded sections, and dropdowns except the workspace picker.
- Five kinds of action with fixed symbols and order; matching map symbols and key.
- Suggestions from wording, checked with 50 scenarios. See [Scenario review](SCENARIO_REVIEW.md).

## Completed — issues from messages, 2026-12-18

- Create an issue from a message, or add it to an open one, on the card itself.
- Unverified crew reports moved out of every feed except Road & Bridge's.
- Status and Edit buttons on cards when a count up top is chosen.

## Completed — department reports, live refresh, Search and Rescue, 2026-12-18

- Each workspace opens on its own report and can flag help needed; Post an update is secondary.
- A log button filters the feed to the department's own entries.
- New and changed cards appear live and flash once; an open post stays current.
- Search and Rescue workspace.

## Completed — one shared feed, 2026-12-18

- Replaced Inbox, Sent/Tracking, Crew reports, Activity log, and Issues tabs with one feed of cards.
- Posting an update is the main action; a request for help is an optional label on a post.
- Big-picture counts that also filter the feed and map.

## Completed — directed actions and map workflow, 2026-12-18 (tabs since replaced)

- Action buttons with short, pre-routed forms and department-specific details.
- Inbox and Sent, with On it, Pass on, Done, Got it, and Undo.
- Address lookup, device location, and a draggable pin on every location field.
- Actions from the map, marker popups, and nearby-issue suggestions.

## Completed — department workspaces, 2026-12-18

- Seven workspaces with only the tools each department uses; role limits enforced in the model.
- Requests with recipient, named person, reply, done, and reopen.
- Road & Bridge verification of crew reports.
- Windows in the same browser update each other.

## Completed earlier — 2026-12-18

- Persistent project instructions, architecture documentation, preview server, and repeatable check command.
- Comparator research and explicit acceptance criteria in [Design review](DESIGN_REVIEW.md).
- 36 named scenario fixtures; 52 passing automated tests; 34 browser scenario workflows plus offline, keyboard, mobile, and stale-tab checks. See [QA results](QA_RESULTS.md).
- Description-only quick entry, scoped association form, readable issue names/status, visible association/update history, coordinate validation, and preserved location narrative.
- Storage-failure and stale-tab safeguards; in-memory drafts retained when switching departments.
- Confirmed-only fresh sample wording, keyboard map markers, honest map scope/legend, and readable mobile report rows.

## Next increments

| Priority | Increment | Done when |
| --- | --- | --- |
| 1 | Shared storage and sign-in (needs a decision on hosting) | Departments on different computers see the same records and can only use their own workspace |
| 2 | Crew report intake | Reports from the separate Survey123 or Field Maps instance arrive in the feed as not verified, once each, with original text intact |
| 3 | Date range export | Records between an incident's start and end can be saved as one file |
| 4 | Unattended browser regression suite | The existing core browser scenarios run locally with isolated contexts, deterministic mapping assets, and failure traces; no dependence on live geocoding |
| 5 | Operator exercise and cross-browser check | Actual users confirm terminology and direct paths; Firefox/Safari and assistive-technology checks identify no blocking workflow failures |
| 6 | Local recovery/export, if needed | Users can preserve/export stored exercise records and recover explicitly without silently replacing history; round-trip compatibility tests pass |
| 7 | Selective source extraction | Extract only modules whose coupling slows a concrete change; behavior tests stay green, storage key and desktop workflow remain stable |

Ideas set aside: a reminder when a request has waited too long without an answer; collecting real (scrubbed) exercise wording to improve the suggestions.

These are follow-up proposals, not automatic authorization to add infrastructure or expand scope. No framework migration is needed for the current app. GitHub CI can follow the local browser suite when repository publishing work is requested.

Shared operational storage, authentication, live county integrations, or production deployment require a separate architectural decision. Browser-local demo department switching is not a multi-user deployment. Do not deploy without explicit approval.

## Exercise review follow-up (proposed)

- Test preserving assignment ordering under filters and showing the substantive reply alongside completion in Summary. See [exercise review](EXERCISES.md).

## Fall flood walkthrough follow-up (proposed)

See [observations and reproduction steps](FLOOD_WALKTHROUGH.md). Review department attribution in ICS 214, replying to assigned reports and returning to a newly validated issue.

## Watertower Fire follow-up

The [May exercise replay](WATERTOWER_FIRE.md) covers historical views, same-minute actions, resource results, search and marker grouping. Remaining exercise consideration: responses added during later training use the actual clock and fall outside the original period. Expand the export range to include them. No simulated clock is built into the app.
