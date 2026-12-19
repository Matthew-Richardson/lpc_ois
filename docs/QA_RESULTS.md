# Iteration results — 2026-12-18

## Delete and restore, 2026-12-19

Automated: 299 checks: 294 pass, 0 fail, 5 skipped (known wording misses). Four new ones cover who can delete, what a deleted issue leaves and keeps, reports with replies, single entries, and Dates before a deletion.

In the in-app browser on the fall flood sample, as OEM at desktop in light mode: a closure was deleted with a reason, left the map and list, showed under Deleted, and was restored; one entry was deleted from its history; the new tutorial step was finished by its arrows and saved records did not change. At 375 px in dark mode: a request and a closure were deleted and listed under Deleted, and Road & Bridge had no Delete, Restore, or Deleted. No console errors. Not checked: real phones, Safari, Firefox, screen readers.

## Marked roads as activities, grouping, and tutorial steps, 2026-12-19

Automated: 295 checks: 290 pass, 0 fail, 5 skipped (known wording misses). Five new ones cover marking a road, numbering, grouping, looking back before a grouping, and who can group. Found and fixed: two stretches marked on one road in the same minute could be numbered in the wrong order.

In the in-app browser with live county road data, a script finished tutorial steps 20 to 36 at desktop size in light mode by pressing only what the arrow pointed at; saved records were the same after Exit. Press a pin, Start from the map, Mark a closed road, and Export were also finished at 375 px in dark mode. On the fall flood sample, an older line with no issue became a road issue, was grouped with another, and Undo put back exactly what was there. No console errors. Not checked again: steps 1 to 19 (not changed), real phones, Safari, Firefox, screen readers, a real Crisis Track import.

## Tutorial, 2026-12-19

Automated: 290 checks: 285 pass, 0 fail, 5 skipped (known wording misses). Five cover the tutorial: practice records stay out of storage, the permissions list, the practice set, step completeness, and button names.

In the in-app browser, a script finished the tutorial by pressing only what the arrow pointed at: all 35 steps at 375 px in dark mode, starting as Viewer. At desktop size in light mode it did the same from Call Center before the last changes; the two steps that failed there were fixed and passed again. Saved records were identical after Exit each time. Also opened at 820 px. Found and fixed: the step said Full where the button says Shelter full, and the arrow stuck when another form was open. Not checked: presses by hand, real phones, Safari, Firefox, screen readers.

## Records picked on the map, 2026-12-19

Automated: 285 checks: 280 pass, 0 fail, 5 skipped (known wording misses). These do not cover the new card in front; it was checked in the in-app browser: the five steps in TESTING.md (zone and road pins, a zone outline, a road line, an end pin, and a shared pin), as OEM, Road & Bridge, and Viewer, at desktop and 375 px, light and dark, with no console errors.

## Evacuation pins and open buttons, 2026-12-19

Automated: 285 checks: 280 pass, 0 fail, 5 skipped (known wording misses). The live county layer had two live zones, JUN-1 and LPA-1; both names showed on their pins and cards, and the two zones without one showed the place name. All six status words were checked by changing the sample zones, with names at zoom 13 and 14. In the in-app browser in the fall flood sample, light and dark, desktop and 375 px: evacuation pins sit on their zones and move beside another pin when one is there; Dates and Export fill blue with an × while open, only one at a time, and close when pressed again.

## End pins, vertical tools, Crisis Track, and the Survey123 form, 2026-12-19

Automated: 282 checks: 277 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser at desktop and 375 px: a stretch on CR 203 had a pin at each end; linking it to the CR 203 closure made all three pins open the same card and ring together; end pins left when zoomed out. The Crisis Track file held 21 road issues and only its own field names.

The Survey123 file was checked by script: question types, unique names, choice lists, references, and defaults. Not checked: opening it in Survey123 Connect, or importing the Crisis Track file into Crisis Track.

## Road stretches and approval location, 2026-12-19

Automated: 280 checks: 275 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser with live county road data: a stretch was drawn on CR 203 from the map and on CR 250 from its card, both following the road; the popup changed and removed a line; CR 240 was traced across its short break. Only OEM and Road & Bridge had the button. With the county service blocked, a straight line was drawn and marked as approximate. A press away from any road said so. A report with a typed place moved the map near it and was approved with one press; another was approved without a location. Checked at desktop and 375 px, light and dark, with no console errors.

Not checked: touch on a real phone, Safari, Firefox.

## Offline forms, clearer counts, and the log filter, 2026-12-19

Automated: 276 checks: 271 pass, 0 fail, 5 skipped (known wording misses).

In headless Chrome with a throwaway profile, a simulated camera and location, and the server stopped: both forms opened; a photo was taken and the report saved; it was still waiting after a reload; when the server and connection returned it sent once, with its photo, original time, and place, and the card showed when it was received. Workspaces were not served from the saved copy. In the in-app browser, the Road log kept the assigned request and the field report line.

The in-app browser does not support the offline copy, so that part was checked only in Chrome. Not checked: a real phone with no signal, iPhone Safari, Firefox.

## In-app camera, map focus, separate road issues, IMT names, and contacts, 2026-12-19

Automated: 271 checks: 266 pass, 0 fail, 5 skipped (known wording misses). Link suggestions for the unlinked messages in all five datasets were the same before and after.

In the in-app browser on port 8144 with disposable data and a simulated camera and location: the camera held until a location arrived and explained when it was blocked; a photo and a video were taken, sent, and shown on the card; the saved photo read back its own location; a photo without a location could not be sent until the pin was set; a refused camera explained what to do. An IMT message needed a name and showed it. Pressing a road and an evacuation zone moved the map and ringed the pin; at 375 px the page did not jump. A sender was added to the Address Book and was then no longer offered. A second CR 240 report became its own issue, CR 240 #2.

Not checked: a real phone camera, microphone, or location prompt; iPhone video; Safari; Firefox.

## Any-pin hover, less typing, crew approval, and test forms, 2026-12-19

Automated: 265 checks: 260 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser on port 8143 with disposable data: hover on a closed road, an evacuation label, and a crew report, light, and a crew report with a photo, dark; a shelter posted with a name and services only; approve, Undo, and reject; both forms at 375 px and the crew form at 1440 px, dark; a generated photo with a location set the pin; a PDF was refused; a generated video sent from one tab appeared in an open Road & Bridge tab and stayed on the approved issue; markup in a message shown as text.

Found and fixed: in the activity window, the first press on a service, status, or issue type was overwritten by the form's own guess. This was there before this change.

Not checked: a real phone camera or location prompt (device location was simulated), HEIC photos, large video, Safari, Firefox, and the generated offline drill files in a browser.

## Link rules, hover list, and repeated text, 2026-12-19

Automated: 259 checks: 254 pass, 0 fail, 5 skipped (known wording misses). Every suggestion for the unlinked messages in all five datasets was listed before and after, as OEM. Link suggestions went from 33 to 12 (fall flood 4 to 1, Wildfire 16 to 3, Watertower 11 to 6, August flood and plane crash 1 each, unchanged). New issue suggestions went from 53 to 23.

In the in-app browser on port 8142 with disposable data: hover list at 1440 px, light and dark; moving onto it, pressing a row, and leaving it; all eight workspaces in the fall flood; Call Center form suggestions; Watertower Fire at 375 px with no sideways scrolling and the pressed list inside the screen. Safari, Firefox, and real phones not checked.

## Assigned requests stay on top, 2026-12-19

Automated: 256 checks: 251 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8141 with disposable data, as OEM: the assigned request stayed under Action required for two matching searches and Open requests, including after Accept; it stayed out of Closed roads, Evacuation zones, and an earlier end date. No console errors. Other workspaces checked by automated tests only.

## Map priorities, symbols, and labels, 2026-12-19

Automated: 255 checks: 250 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8140 with disposable data, in the fall flood, Wildfire, Plane crash / MCI, and Watertower Fire at 1440 px: closed roads, the fire, and the crash lead shared pins; list, Zoom in here, legend, filters, and Dates work; no console errors. Flood · August was not opened. Watertower Fire also at 375 px: no sideways scrolling in any of the eight workspaces, and evacuation labels stay inside the map. Light at both sizes; dark at 1440 px only.

Found and fixed: closed roads and the fire were hidden under field report pins; finished requests stayed on the map through their replies; clearing Dates flashed every card as new; a long suggestion button made the page wider than a phone; the Wildfire and Plane crash drills had no fire or crash on the map. Offline drill files were rebuilt but not opened. Safari, Firefox, and real phones not checked.

## One card per place, 2026-12-18

Later the same day the Also here line was removed from cards and Summary at the owner's request; automated checks were rerun, and a shelter card, its Summary, and the shared pin were checked in the browser on port 8138.

Automated: 240 checks: 235 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8137 with disposable data, as OEM: started a second facility at "the Fairgrounds" and was offered the open one; added Sandbags from that wording; set the shelter to Full while the other services stayed open; changed services and undid it; logged a water main break there; opened one pin holding several records and chose from its list; linked a check-in message and was offered Check-in. Other departments and Viewer do not see Change services here. The feed and map fit 375 px for OEM with no sideways scrolling. Dark mode checked, and the map list in light mode. Safari, Firefox, and real phones not checked.

## Link choices, Supplies tag, and header, 2026-12-18

Automated: 234 checks: 229 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8025, with three issues at one address: linked and undid from a card, from the entry form suggestion, and from Location; tagged two supplies, found them by search, and got them back after Undo; Supplies appears only for OEM. All eight workspaces fit 375 px; light and dark checked; the title stands alone when the logo cannot load. Safari, Firefox, and real phones not checked.

## Shelter and facility statuses, 2026-12-18

Automated: 232 checks: 227 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8024: logged a shelter whose wording preset Open, changed it to Full, closed it, and undid the close; ICS 201 shows the new words; records saved with the older statuses still open; the form fits 375 px. Safari, Firefox, and real phones not checked.

## Header line and descriptive titles, 2026-12-18

Automated: 230 checks: 225 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8023: LPC OEM measured at the exact center at 1440 px and 375 px in all eight workspaces with no sideways scrolling; a shelter and a facility, with and without a name, read correctly on cards. Saved titles are unchanged. Safari, Firefox, and real phones not checked.

## Branding, values at risk, FEMA forms, CSV, and Address Book, 2026-12-18

Automated: 228 checks: 223 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8022:

- Header, log button, Export panel, Address Book, and forms in light and dark. At 375 px wide, no sideways scrolling in any of the eight workspaces on the feed, Export panel, Address Book form, or ICS 209.
- Building value against county parcels: Hermosa $126,992,880 on 157 parcels; Pine Winds $253,090 (marked partial); Junction Creek and Meadowbrook have none on the parcel record. With the county service blocked, cards and ICS 209 still open and say totals are unavailable.
- Address Book: a Viewer added a contact; OEM imported a file, and importing it again added nothing; an Excel file was refused with instructions; remove and undo.
- Contents of all four CSV files: no caller names or numbers from the sample.
- ICS 201, 209, and 214 printed to PDF with Chrome and the pages inspected. Text typed on a form prints and changes no record.
- Records saved without an Address Book open with activities and issues unchanged.

Not checked: paper printing, Safari, Firefox, screen readers, real phones, CSV files in Excel itself, and review of the forms by ICS or State staff.

## Action colors, evacuation outlines, measuring — 2026-12-18

Automated: 218 checks: 213 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8021:

| Check | Result |
| --- | --- |
| Update and Validate menus in light, Requests in dark | Pass |
| Counts: Junction Creek 41 addresses, 1 parcel; Pine Winds 31, 1; Meadowbrook 63, 1; Hermosa 249, 157 | Returned by county GIS; not checked by hand |
| Junction Creek and Pine Winds use live county zones JUN-1 and LPA-1; others are dashed examples | Pass |
| County service down, then back | Pass |
| Area by pressing the map, including on an outline; distance; radius; counts inside; Esc | Pass |
| Every menu and form on the first ten cards fits 375 px in all eight workspaces | Pass |

Not checked: touch measuring on a real phone, the Track as issue and Map location colors by eye, Safari, Firefox, or screen readers.

## Review changes — 2026-12-18

Automated: 215 checks: 210 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8020:

| Check | Result |
| --- | --- |
| A call with name, number, and an unknown place posts on the first press | Pass |
| An evacuation zone with no location is created, marked Not on map, and placed later | Pass |
| County Road 250, closed road, 911, and highway 550 find records | Pass |
| Two evacuation pins at one spot stack, and settle when zoomed in | Pass |
| Map button goes to the map and back at 375 px; every activity form in all eight workspaces fits | Pass |
| Summary shows full dates and no caller name or number | Pass (print styles viewed on screen) |

Not checked: the system print dialog or paper output, Safari, Firefox, or screen readers.

## Even pins, softer colors, and review — 2026-12-18

Automated: 211 checks: 206 pass, 0 fail, 5 skipped (known wording misses). In the in-app browser on port 8019: GO, SET, ACCESS, and PLAN pins are one size with no motion; light and dark were viewed at 1366 px and light at 375 px. Main text and link colors measure 5.4:1 or better against their backgrounds. The review covered Call Center, OEM, Road & Bridge, Fire, and Viewer tasks; suggestions are in the [roadmap](ROADMAP.md). DECC, Radio Room, and Search and Rescue were only opened at phone size. No real users took part.

## Clear updates, urgent toggle, and dark mode — 2026-12-18

Automated: 211 checks: 206 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8018:

| Check | Result |
| --- | --- |
| Dates turns off from its own button, a second press on an incident, and Clear dates | Pass |
| Urgent status change, detail edit, and reassignment show the exact change and a red edge | Pass |
| A card with an open request still shows its last change | Pass |
| Light and dark on the feed, forms, history, legend, street map, road and flood layers; choice kept after reload | Pass |
| GO, SET, and SHELTER pins in county colors; GO pulses (removed the same day) | Pass |
| Every form on the first nine cards in all eight workspaces (297) fits 375 px | Pass |
| `#911` opens DECC | Pass |
| Records saved by an earlier version are unchanged (Node) | Pass |

Not checked: dark mode on Topo and Satellite, the reduced-motion setting, ACCESS and PLAN pins in the browser, Safari, Firefox, or screen readers.

## Incident dates, county layers, and clearer actions — 2026-12-18

Automated: 207 checks: 202 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8016:

| Check | Result |
| --- | --- |
| Incident start with an earlier time posts with its own tag; Incident end fills in the open incident's name; the pair becomes a date range | Pass |
| Only OEM has the Incident start and end choices | Pass |
| Dates narrows feed, counts, and map; Show all activity restores them | Pass |
| Live county zones (2) and road data (50) load, draw below markers, and open a popup | Pass |
| All nine county reference maps draw | Pass |
| A failed live layer says Unavailable right now; a failed reference map says some of it did not load | Pass |
| Action groups and options in all eight workspaces, Dates, and Layers fit 375 px | Pass |
| Records saved by the previous version, with two incidents, are unchanged; one sample entry is added | Pass |

Fixed on the way: on phones the Layers list ran past the map and a long legend squeezed it. Not checked: the 5-minute refresh of live layers, Safari, Firefox, screen readers, or review by local staff.

## Incidents, map layers, and flood sample — 2026-12-18

Automated: 204 checks: 199 pass, 0 fail, 5 skipped (known wording misses). Checked in the in-app browser with disposable data on port 8015:

| Check | Result |
| --- | --- |
| Start, cancel, end, undo, and resume an incident; a Call Center window updates each time and has no incident buttons | Pass |
| A call logged there during an incident is tagged with it and keeps name and phone apart | Pass |
| A half-typed incident name survives a live refresh; HTML in the name is shown as text | Pass |
| Street, Topo, and Satellite load; radar is below markers | Pass |
| Radar draws precipitation (checked across the US; the county was clear) | Pass |
| Four field reports on the map; the count narrows feed and map; Not valid removes the marker | Pass |
| All eight workspaces and the map control fit 375 px | Pass |
| Previous version's saved data (181 records) is unchanged after the sample is added (checked in Node) | Pass |

Fixed on the way: a field report was hidden under another marker; OEM and Road & Bridge demo people shared a name. The name change and a label-wrapping fix came after the browser checks. Not checked: radar's 5-minute refresh and its unavailable message, Safari, Firefox, screen readers, or the sample against county records.

## Terminology and action groups — 2026-12-18

Automated: 198 checks: 193 pass, 0 fail, 5 skipped (known wording misses).

Checked in the in-app browser with disposable data on port 8014:

| Check | Result |
| --- | --- |
| Every form reachable from the first eight cards in all eight workspaces (270 openings) has a title and fits 375 px | Pass |
| Every activity tab and its options fit 375 px | Pass |
| Status and situation in one form, with Undo; empty form explains what is needed | Pass |
| Answer a request for information; reassign a request | Pass |
| Validate a crew report by creating an issue | Pass |
| A request ending in a question mark is set to Information | Pass |

Found and fixed: Close and Submit wrapped or overflowed. Not checked: the other three validation results in the browser, Unlink a report, Safari, Firefox, screen readers, or review by local staff.

## One activity window and tiered menus — 2026-12-18

Automated: 195 checks: 190 pass, 0 fail, 5 skipped (known wording misses).

Checked in the in-app browser with disposable data on port 8012, and on 8013 with the map blocked:

| Check | Result |
| --- | --- |
| New activity opens on the department's usual report in all seven posting workspaces; Post is off until something is typed | Pass |
| Post, then Undo, removes it and returns the text as a draft | Pass |
| Text and a picked place carry over when switching tabs | Pass |
| Road report without a place: one prompt, then shared as a message | Pass |
| Card menus open group by group; Esc steps back; arrow keys move | Pass |
| Create issue, change status with Undo, edit details, move pin with Undo, full history | Pass |
| Ask a department from a card, answered by them, all on one card | Pass |
| Open form and typed text survive a live update; closed update text is kept | Pass |
| Map popup and empty-spot popup | Pass |
| 375 px width: no horizontal scrolling in any workspace or group | Pass |
| Map blocked: posting and menus still work | Pass |

Found and fixed: switching workspace flashed every crew report; a picked place was lost when switching tabs before typing. Not checked in the browser: each crew report result, hand to someone else, remove a report, Safari, Firefox, screen readers, or real operators.

## One layer, symbols, and triggers — 2026-12-18

Automated: 193 checks: 188 pass, 0 fail, 5 skipped (wordings the suggestions are known to miss). Scenario results are in [Scenario review](SCENARIO_REVIEW.md).

Checked in the in-app browser with disposable data on port 8010, and on 8011 with the map blocked:

| Check | Result |
| --- | --- |
| Typing suggests who to ask and an open issue to add to; pressing Ask OEM sends the request | Pass |
| OEM creates an evacuation zone from that message, sets it to Set, and edits people affected, all on the card | Pass |
| One press adds a message to the closure it names; Undo restores it | Pass |
| A panel keeps its text and focus when a post arrives from another window | Pass |
| Ask someone else, Answer, Post and mark done, Check report (no issue needed) | Pass |
| Map popup: Move pin with Undo, Change opens on the card; Add to map on a message | Pass |
| Markers are keyboard focusable, named, and open with Enter | Pass |
| All eight workspaces: no horizontal scrolling at 375 px; at most four buttons seen on a card | Pass |
| Viewer sees details and Map only | Pass |
| Map blocked: posting and panels still work | Pass |

Found and fixed: the pressed main button was unreadable; Road & Bridge messages shared the hazard symbol; the create form was below the list of open issues. Not checked: the other three Check report results and Remove from this issue in the browser, Safari, Firefox, screen readers, or real operators.

## Issues from messages — 2026-12-18

Automated: 94 of 94 checks pass (36 scenarios, 58 others).

Checked in the in-app browser with disposable data on port 8009:

| Check | Result |
| --- | --- |
| Radio message about an evacuation shows Create evacuation zone for OEM; zone created at Set with a picked point | Pass |
| Panel keeps its text and focus when another post arrives | Pass |
| A message naming Exercise Road K lists that closure first; one press adds it, Undo restores it exactly | Pass |
| Panel opens from a map popup and cancels cleanly | Pass |
| OEM, Call Center, Fire, and Viewer feeds have no unverified crew reports; OEM can review them from the count | Pass |
| Choosing Evacuation zones shows Set, Go, Lift, and Edit on the cards | Pass |
| 375 px width: no horizontal scrolling | Pass |

Found and fixed during this check: a field named `find` stopped the panel from opening. Not checked: Safari, Firefox, screen readers, or real operators.

## Department reports, live refresh, Search and Rescue — 2026-12-18

Automated: 90 of 90 checks pass (36 scenarios, 54 others).

Checked in the in-app browser with disposable data on port 8008:

| Check | Result |
| --- | --- |
| Every workspace opens on its own report, with Post an update first among the buttons | Pass |
| Choosing a call type suggests a department; clearing it or choosing another is respected | Pass |
| Call flagged for Search and Rescue appears live at the top of their window and flashes | Pass |
| Text being typed in the other window is kept | Pass |
| Call log filters the feed and map to that department | Pass |
| Road report: choosing Road closure sets Closed; the record and marker appear | Pass |
| An open post updates live when another department presses On it | Pass |
| No flash on first load or when switching workspaces | Pass |
| 375 px width: no horizontal scrolling | Pass |

Not checked: the flash after returning to a hidden window, the reduced-motion setting, Safari, Firefox, screen readers, real operators, or separate computers (not supported).

## One shared feed — 2026-12-18

Automated: 84 of 84 checks pass (36 scenarios, 48 others). Tests of the removed inbox and tab functions were rewritten for the feed.

Checked in the in-app browser with disposable data on ports 8006 and 8007:

| Check | Result |
| --- | --- |
| Typing an update reveals location and help options; posting reaches every workspace | Pass |
| 911 asks Road & Bridge for help; pinned for them, On it visible to the Viewer | Pass |
| Answering a question from its issue card marks it done and keeps one card | Pass |
| Crew report verified from the feed; the count drops | Pass |
| Choosing Roads closed narrows the feed and the map to the same five records | Pass |
| Reopen road, then Undo | Pass |
| Pressing an empty map spot offers an update or a shortcut there | Pass |
| Viewer has no posting or editing controls | Pass |
| Two windows: a new post appears live and text being typed is kept | Pass |
| 375 px width: no horizontal scrolling | Pass |
| Map and address service blocked: update still posted | Pass |

Not checked: Safari, Firefox, screen readers, or real operators.

## Directed actions and map workflow — 2026-12-18 (tabs since replaced)

Automated: 81 of 81 checks pass (36 scenarios, 45 others).

Checked in the in-app browser with disposable data on ports 8004 and 8005, using the live address service:

| Check | Result |
| --- | --- |
| Typing "CR 250" suggests County Road 250, Durango; Enter pins it and asks for the exact spot | Pass |
| Dragging the pin updates the point and keeps the road name | Pass |
| Caller road problem reaches Road & Bridge, marked On it, then made a road record without retyping | Pass |
| Pressing an empty map spot starts Close a road there with the nearest place filled in | Pass |
| Reopen from a marker popup and Restrict from a dialog, each undone | Pass |
| OEM passes a request to Fire with a note | Pass |
| Unpinned address is looked up on send; text with no match is sent without a pin and says so | Pass |
| Viewer sees no action buttons | Pass |
| 375 px width: no horizontal scrolling | Pass |
| Use my location, with a simulated position and a simulated refusal | Pass |
| Map and address service blocked: report still sent, with a plain explanation | Pass |

Not checked: Use my location on a real device, Safari, Firefox, screen readers, or real operators.

## Department workspaces — 2026-12-18 (earlier the same day)

To do was later replaced by Inbox and Sent.

Automated: 66 of 66 checks pass (36 scenarios, 30 others). Scenarios where a department edited another department's issue now run the edit as OEM, matching the new permissions.

Checked in the in-app browser with disposable data on ports 8002 and 8003:

| Check | Result |
| --- | --- |
| Call Center need with a picked map point, sent to OEM; markup shown as text | Pass |
| 911 question answered by Road & Bridge; answer reaches 911 and closes the question | Pass |
| Crew report verified into a road closure, point picked from inside the dialog, original text kept | Pass |
| Radio message to Fire with a named person; blocked if no department is chosen | Pass |
| 911, Radio Room, and Fire see no issue-editing controls; Viewer sees no entry or edit controls | Pass |
| Two windows: Fire receives the message live with its draft intact; done status returns to Radio Room | Pass |
| Map blocked: issue created with typed coordinates, then updated | Pass |
| 375 px width: no horizontal scrolling | Pass |

Not checked: Safari, Firefox, screen readers, live address lookup, or real operators.

## Earlier iteration (single workspace)

The results below describe the previous interface.

The scope for this iteration is the activity log, association of reports with operational issues, and their shared map. All reports are assumed confirmed. No publishing, approval workflow, ReadyLaPlata integration, backend, or deployment was added.

## Acceptance outcome

The implementation meets the bounded acceptance criteria in [DESIGN_REVIEW.md](DESIGN_REVIEW.md) for this local fictional prototype. Evidence consists of **52 passing automated tests**, including **36 named scenarios**, plus **34 scenario workflows exercised through real browser interactions**. Two malformed/legacy-data scenarios (EM-30 and EM-35) were validated at model level, not created through UI controls. This is not production certification or a claim of cross-browser coverage.

## What changed after testing

| Finding | Correction | Evidence |
| --- | --- | --- |
| Typing a routine report expanded optional fields | Details stay collapsed until requested | Browser: description + Enter saves; focus returns to entry |
| Association form offered ignored fields | Only association/location controls shown | Browser relink form inspection; original fields preserved by model assertions |
| Opaque issue IDs obscured context | Log shows issue title and current status | Browser linked reports and issue dialogs |
| Link history existed only in storage | Report detail shows actor/time/from/to; updates show field changes | Browser EM-10; model preservation/history checks |
| Whitespace issue locations and invalid coordinate inputs could slip through | Validate meaningful location and complete bounded coordinate pairs | EM-33/34; partial-pair regression tests |
| Map picking replaced location text | Keep supplied narrative; fill coordinates | Browser point-pick with preserved “Fictional access point” |
| Map failure allowed search form navigation | Prevent native navigation and display fallback | Offline browser test preserved draft and saved report |
| Slow address results could replace a later search | Sequence guard and 10-second request timeout | Automated late-response and service-failure tests |
| Malformed storage could be overwritten by sample data | Read-only error state; preserve stored bytes | Corrupt v2/schema and denied-read tests |
| Stale tabs could overwrite newer updates | Snapshot comparison plus storage-event warning | Model test and two actual browser tabs; unsaved draft retained |
| Narrow screen clipped report text horizontally | Wrap report rows below 600px; full-width search | 390×844 screenshot, log width equals content width (376px) |
| Map markers inaccessible by keyboard | Named focusable marker controls with Enter/Space activation | Browser Enter opened issue popup and linked chronology |
| Drafts vanished on department change | Keep one in-memory draft per demo group | Browser OEM → Logistics → OEM restored original draft |
| Fresh exercises contradicted confirmed-only scope | New fixture wording/flags updated; stored history untouched | Initial regression caught a remaining false flag; fix rerun passed |

## Workflow evaluation

Counts are deliberate control activations on the tested direct path; typing is excluded. They are interaction counts, not timed usability-study results.

| Workflow | Observed path / unnecessary actions removed | Clarity and duplicate-entry outcome | Operational value |
| --- | --- | --- | --- |
| Routine log | Type + Save or Enter: 1 submission | No optional form forced open; identity automatic | Fast radio/coordination logging |
| New report linked to issue | Details → select issue → Save: 3 controls | Recognizable title/status; no issue duplication | Different departments contribute to one issue |
| Associate an unlinked report | Link record → select issue → Save link: 3 controls | No retyping; author/time/description retained | Group observations as the situation becomes clear |
| Correct a linked report | Open report → Change link → select issue → Save link: 4 controls | Previous/new link shown in history | Correct mistakes without replacing evidence |
| Promote report to issue | Link record → choose kind → Save link: 3 controls when location exists | Reuses original description and location | Create one current operational issue from an observation |
| Located report | Details → enter coordinates → Save: 2 controls plus fields, or Pick location + point | Text location retained; coordinate bounds visible | Log a point without needing an issue |
| Issue history | History: 1 control | Selected issue clearly named; multi-department chronology | Shift handoff and shared situational context |
| Status update | Open issue → choose status → Save change: 3 controls | Immediate current status; original reports unchanged | Track resolution/reopening without repeated narratives |
| Message receipt | Open report → Acknowledge receipt: 2 controls | Received state distinct from confirmation/approval | Record receipt of relayed information |
| Search/filter recovery | Search or filter; Clear filters: 1 reset | Map scope explicitly independent of log filters | Reduce log noise without implying map exclusions |
| Failure recovery | Inline error or persistent read-only warning | Draft retained; no false successful save | Protect work during storage/map failure |

Desktop screenshot inspection used 1440×1000. Mobile inspection used 390×844. The initial mobile screenshot exposed horizontal report clipping; the revised screenshot and measured DOM widths verified the fix. Browser captures were inspected in the development conversation, not saved as a screenshot baseline. No warning/error entries were captured in the normal QA tab's console at the checked point; offline CSP-block messages are expected in the offline tab.

## Scenario execution

Inputs and expected outcomes: [tests/scenarios.json](../tests/scenarios.json). Reproducible assertions: [tests/model.test.cjs](../tests/model.test.cjs). The browser run used equivalent fictional text prefixed with each scenario ID, with workflow variants noted below. It used port 8002, separate from the user's saved preview on port 8000.

| ID | Scenario | Automated | Browser evidence |
| --- | --- | --- | --- |
| EM-01 | OEM briefing | Pass | Description + Enter; collapsed Details |
| EM-02 | Dispatch stalled-bus relay | Pass | Located standalone report saved |
| EM-03 | Road & Bridge tree obstruction | Pass | New issue created from entry |
| EM-04 | Fire access assessment | Pass | Linked to existing road issue |
| EM-05 | Communications radio relay | Pass | Message saved and acknowledged |
| EM-06 | Call Center duplicate-observation context | Pass | Second report linked without duplicate issue |
| EM-07 | Public Health clinic readiness | Pass | Located facility issue created |
| EM-08 | Human Services warming center | Pass | Located facility issue created |
| EM-09 | Logistics generator delivery | Pass | Linked clinic report; map marker count unchanged |
| EM-10 | GIS association correction | Pass | Relinked road → clinic; visible link history |
| EM-11 | Misassociated road observation | Pass | Unlinked without replacing report |
| EM-12 | OEM escalation | Pass | Existing located flood report promoted to road issue |
| EM-13 | Hazard cleared | Pass | Resolved issue plus chronology |
| EM-14 | Road reopened | Pass | Closed → Open road update plus chronology |
| EM-15 | Communications restoration | Pass | Browser variant: clinic radio-link note, Monitoring status |
| EM-16 | Dispatch receipt acknowledgment | Pass | Received state and receipt audit |
| EM-17 | Call Center inquiry without geometry | Pass | Description-only report |
| EM-18 | Finance cost tracking | Pass | Description-only report with department identity |
| EM-19 | Administration staffing | Pass | Description-only report with department identity |
| EM-20 | External Affairs coordination | Pass | Description-only report with department identity |
| EM-21 | Logistics staging point | Pass | Located standalone report |
| EM-22 | Shared clinic issue | Pass | Public Health report linked to existing clinic |
| EM-23 | Shelter transport | Pass | Human Services report linked to shelter |
| EM-24 | Unlocated outage issue | Pass | Unlocated issue plus separately located linked report |
| EM-25 | Correct point | Pass | Browser variant: clinic coordinate correction |
| EM-26 | Remove uncertain geometry | Pass | Cleared clinic coordinates; text location retained |
| EM-27 | Significant access impact | Pass | Significant wildfire-access report found by filter |
| EM-28 | Field submission | Pass | Submission present once after two reloads |
| EM-29 | Agency submission | Pass | Agency submission entered shared log |
| EM-30 | Rejected legacy submission | Pass | Model only; no rejection UI exists in current scope |
| EM-31 | Backdated handoff report | Pass | Original occurrence date visible after search |
| EM-32 | Literal markup in radio message | Pass | Text rendered literally; no script execution observed |
| EM-33 | Invalid point | Pass | Error shown, draft retained |
| EM-34 | Missing issue location | Pass | Whitespace location rejected |
| EM-35 | Missing issue ID | Pass | Model only; normal UI offers existing IDs |
| EM-36 | Note without status change | Pass | Browser variant: shelter supply note added to history |

Additional browser checks covered point picking, keyboard marker activation, role-draft restoration, actual two-tab stale-write prevention, and reporting with external map resources blocked on port 8003.

## Limits and remaining work

- Storage is still local to a browser/origin. Stale-write checks are defensive, not a transactional multi-user database. Simultaneous writes are not a supported shared operational workflow.
- The repeatable automated suite runs actual application model functions with DOM/storage/map stubs. Browser interactions were executed separately through the local browser tool; there is no unattended browser CI suite yet.
- Browser checks used the in-app browser only. Firefox, Safari, assistive-technology sessions, and real operator field trials remain follow-up validation.
- Live basemap loading worked during inspection. Geocoder failure/race behavior is automated with mocks; live geocoding availability and accuracy were not accepted as a dependency for reporting.
- Unsaved drafts survive switching demo departments within the page, not a reload or browser closure. Storage warnings explicitly tell users to copy drafts before reloading.
- Existing saved historical approval wording is intentionally preserved. Only new sample data follows the revised wording.
- No changes were committed, pushed, or deployed.

## Watertower Fire replay after the six fixes

The [replay findings](WATERTOWER_FIRE.md) include role-by-role results and limitations. Automated checks passed 246 with five existing skips. Disposable Chrome runs used the local copy of Leaflet 1.9.4 with external requests blocked. The map replay checked 12 marker keys in the exercise and 57 after adding 45 temporary calls. The largest list held 52 entries. The test selected the last one and verified its details. No live GIS or physical device checks.
