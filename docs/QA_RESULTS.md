# Iteration results — 2026-12-18

## Road crew report in three steps, 2026-12-30

Automated: 378 checks: 373 pass, 0 fail, 5 skipped. In Chrome with a disposable profile at phone size, with a stand-in camera and location: the form opened with the server off, and again from a cold start with no internet at all; two photos and answers survived a reload; the report saved, backed up to downloads, and stayed waiting after another reload; it and a second report without photos sent by themselves once the server was back, once each, with the photos readable in the workspace. The form's map was then removed at the owner's request; with location refused, photos still worked, Send asked for a location, and typing one was enough. The iPhone path was checked only by imitating one: one press handed the photo to the share sheet. The IMT message still sent, and `#oem` did not open offline. Not checked: a real iPhone or Android phone, a real camera or GPS, video in the new camera screen, gloves or bright sun, and a full device.

## EOC dashboard, 2026-12-30

Automated: 376 checks: 371 pass, 0 fail, 5 skipped. In the in-app browser: the flood sample at 1920 × 1080 and 1366 × 768, Plane crash / MCI at 1920 × 1080, and Wildfire at 3840 × 2160. All rows fit whole, all 18 road issues took a turn, a zone status change showed at once (then taken out), Esc brought back Activity and light mode, and opening `#oem/dashboard` directly worked. Not checked: a real TV, Full screen, and keeping the screen awake for hours.

## Incident page repaired and moved beside Tutorial, 2026-12-30

The Incident page opened without its list of incidents: it still called `simple()`, removed with the Simple and Detailed modes, so nobody could change a level or close an incident. No earlier check drew the list; one does now. Automated: 374 checks: 369 pass, 0 fail, 5 skipped. In the in-app browser as OEM: changed a level, started and closed a made-up incident, and used Show its activity; test changes were taken out. The button shows for OEM and DECC, not for Road & Bridge or Viewer, and the header fits at 375, 800, 1310, 1361, 1440, and 1710 px. Not checked: dark mode, and a real phone.

## Each zone status needs its own alert answer, 2026-12-30

Automated: 373 checks: 368 pass, 0 fail, 5 skipped. In the in-app browser as OEM: SET, GO, and Lift evacuation from a card, and Shelter in place from the Zone page, each saved and then asked Was the LPCAlert sent for that status, including after an alert was sent for the status before. Closing the question left it on the card; answers changed the tag; Undo of a status brought back the earlier answer; Road & Bridge was not asked. Test changes were taken out. Not checked in the browser: phone width, dark mode, and Log as sent on LPCAlert answering the question.

## Zone requests ask about the LPCAlert; parcel lines one step sooner, 2026-12-30

Automated: 372 checks: 367 pass, 0 fail, 5 skipped. In the in-app browser as OEM: parcel lines and address dots without numbers showed at zoom 15, and numbers at 17. On an accepted zone request, Complete asked Was the LPCAlert sent? Yes marked the alert and completed it, one Undo reversed both, No alert needed completed it unmarked, and Not yet opened LPCAlert on that zone with the request still open. The test request was taken out. Not checked in the browser: Submit and complete request on a zone, zoom 16, and phone width.

## Password managers kept out of the boxes, 2026-12-30

Automated: 371 checks: 366 pass, 0 fail, 5 skipped. In the in-app browser every text box on the Activity, Incident, Critical, Zone, LPCAlert, and Address Book pages and in the Issue and Activity forms carried the settings, with no repeated ids; on the IMT message, name, phone, and email kept their phone suggestions. Not checked: 1Password itself, and Safari with Apple Passwords. The test browser has neither.

Later the same day, the owner still saw Safari offering contacts. The search-style ids were removed, and an invisible character now goes inside words such as Name and Address in labels and hints. The boxes look the same, and no trigger word was left on the Activity, Incident, or Address Book boxes. Whether Safari stops is not confirmed: Apple documents that it ignores the page's request, and leaves the choice to Safari's own AutoFill settings.

## No pin label, and × beside the map pin, 2026-12-30

Automated: 370 checks: 365 pass, 0 fail, 5 skipped. The icon-only button was not noticed, so it is now labeled No pin and shows whenever the red × does. In the in-app browser with mouse presses: pressing the pin itself kept it, dragging moved it, and the × beside it removed the pin and kept the words; No pin did the same, also for typed words with no pin. The crew form at 375 px fit, and its × worked with a simulated press. Not checked: a real touch screen, dark mode.

## General location: remove only the pin, 2026-12-30

Automated: 369 checks: 364 pass, 0 fail, 5 skipped. In the in-app browser as OEM: the button removed the pin and kept the words; an issue posted with an edited general location stayed unpinned and said Not on map; doing the same from Edit location on a pinned road closure saved and showed Map pin removed. The layout was seen at 1211 and 375 px. Test records were taken out again. Not checked in the browser: turning a message with a general location into an issue, the crew and IMT forms, and dark mode.

## Map opens on the county, 2026-12-30

Automated: 368 checks: 363 pass, 0 fail, 5 skipped. In the in-app browser the whole county boundary was in view and centered (equal margins on opposite sides, within a pixel) after a refresh at 1211, 1600, and 375 px wide, and after pressing Whole county from a close-up at 1211 px. Not checked: Critical and LPCAlert, which use the same code, and the Zone page, which still opens on its zones.

## Map search suggestions, 2026-12-30

Automated: 367 checks: 362 pass, 0 fail, 5 skipped. In the in-app browser, with a public agency as the owner: address, parcel number (with dashes), account number, and owner name in another word order each brought suggestions in under half a second; a choice outlined the parcel with its facts; an owner's 45 parcels were outlined and listed; arrow keys, Esc, and Enter worked; Issue here opened a report at the spot with no owner name in it; LPCAlert took the spot; Viewer and 375 px worked.

Not checked in the browser: choosing a suggestion while a report is picking its location, and the county service being down (both follow tested code paths only in part).

## County photo and layer groups, and Open in LPC GIS, 2026-12-30

Automated: 365 checks: 360 pass, 0 fail, 5 skipped. In the in-app browser: the map opened on the county photo with roads, on Activity, Critical, and Zone; each of the 14 groups loaded at zoom 15 with no failed pictures (Assessor had not finished after 6 seconds); Street dropped the photo's layers and Aerial brought them back; dark and 375 px were checked. Open in LPC GIS was in the popup of all 12 pins in the sample, and each link's extent contained its pin.

Default layers then changed to roads, public and tribal lands (zoom 14), dark parcel lines (zoom 16), and address points (zoom 17): each showed at its zoom in the browser, and stretched pictures from the last zoom were hidden once a zoom ended.

The county boundary was then added, on by default: it was seen on Aerial (light) and Street (dark), loaded on Topo and on Critical, Zone, and LPCAlert, and turned off and on in Layers.

Not checked: every one of the individual layers by eye, or the county map past its disclaimer.

## Issue and Activity, and photos that carry their report, 2026-12-30

Automated: 362 checks: 357 pass, 0 fail, 5 skipped. In the in-app browser on a separate test address: listed both buttons, their types, and the map strip in all eight workspaces; as Call Center typed under Issue, switched to Activity and back, and submitted a road hazard, which was assigned to Road & Bridge. On the crew form with a simulated camera and location: a photo saved a copy at once, and Save again wrote the finished report; both files read back with the right place, time, and details. As Road & Bridge: a photo filled in a blank road issue, one already in the records was refused, and two were added to an open issue. With a simulated iPhone share sheet: cancel kept the button, saving cleared it, and nothing downloaded. Tutorial: every step opened. Checked 375 px dark for OEM and the crew form.

Not checked: a real iPhone or Android phone, a real camera, the phone's photo library, and photos after they pass through a mail or messaging app.

## Simple view rework, 2026-12-22

Automated: 359 checks: 354 pass, 0 fail, 5 skipped. In the in-app browser in Simple: OEM showed the log box and nine big buttons; a map press then Shelter opened the shelter form pinned at that spot with Shelter chosen; typing one letter in the log box opened the OEM log with the letter and the cursor in the message; Mark road closed started the stretch tool; a road closure card had all six action groups. Call Center at 375 px showed the call types as big buttons. Dark mode checked. Test records, the view, and the theme were put back.

## Incident page and Simple view, 2026-12-22

Automated: 358 checks: 353 pass, 0 fail, 5 skipped. In the in-app browser as OEM: set the flood to Partial activation (card showed the change, who, and when), started a Winter storm at Monitor with no name (named "Winter storm Dec 22"), closed it (moved under Closed); Later the same day DECC was given the same buttons: as DECC, raising the flood to Full activation posted one entry by Kati F. (DECC). Simple: only Activity and Incident tabs, no tool row or map tools, card groups Update and Request assistance, OEM activity window kept OEM log, Situation update, Shelter / facility, POD, and Other issue; Road & Bridge kept Road condition report and Situation update. The tutorial ran in Detailed from Simple and returned to Simple. Checked at 1440 px and 375 px. Test records were restored afterward.

Not checked: Simple in every workspace at in-between widths.

## Open and last 24 hours, and the filter row, 2026-12-20

Automated: 356 checks: 351 pass, 0 fail, 5 skipped. In the in-app browser: as OEM the sample feed went from 45 to 30 cards with Open and last 24 hours on; the title and button said so. The counts sit on their own rows and the tools on one row below a thin line, with Show OEM log only at the right, at 1440 px for OEM and Call Center and at 375 px for OEM and Viewer.

Not checked: other workspaces at in-between widths (about 900–1250 px).

## Blank test incident, 2026-12-20

Automated: 355 checks: 350 pass, 0 fail, 5 skipped. In the in-app browser as OEM: + New opened a blank incident (0 issues, 0 activities, 5 sample contacts). After one entry, + New again was blank and offered Bring back the last one, which restored that entry. The test copies were removed afterward.

## Critical in six groups, and Near, 2026-12-20

Automated: 354 checks: 349 pass, 0 fail, 5 skipped. In the in-app browser as OEM at 1440 px and 375 px (dark): six group rows, Layers opened one group at a time. JUN-1 from the list showed water and sewer lines inside its outline. CR 213 #2 within ½ mile listed a law enforcement site, a medical facility, an LPEA primary substation, water and sewer lines, water wells, county sites, a UMTRA site, and a bridge, with distances; 1 mile and ¼ mile re-asked. Pressing a pin on the map did the same. A test CSV import showed in Near and was removed with Undo. On a phone the six header tabs wrap to two lines. Test data and imports were removed afterward.

Not checked: very large zone outlines from the county (they are thinned to about 300 corners before asking); touch screens, Safari, Firefox.

## Zones only on the Zone page, centered names, alert tags, Critical, 2026-12-20

Automated: 353 checks: 348 pass, 0 fail, 5 skipped. In the in-app browser as OEM at 1440 px (dark): Activity had no Evacuation zone tab or Evac zone tool; zone pins and JUN-1 sat inside their outlines (one older pin moved about 1.1 km to its outline's middle); zone cards showed No alert sent. Critical loaded the county layers with counts (for example 34 fire stations, 19 substations, 99 transmission lines, 337 water lines); water wells and gas wells loaded once zoomed in. A GeoJSON and a CSV import showed, and remove with Undo worked. A map popup's Show in Activity opened the card in front. Viewer saw Critical without Import. At 375 px in light mode the map comes first, then the list. Test data and the test imports were removed afterward.

Not checked: touch screens, Safari, Firefox; very large imports near the browser's storage limit; county service outages (each layer says unavailable).

## Zone checks, new numbers, and alert sent, 2026-12-20

Automated: 351 checks: 346 pass, 0 fail, 5 skipped. In the in-app browser at 1440 px, dark, as OEM: a real double-click closed outlines on the Zone page and with the Evac zone tool. Splitting Meadowbrook showed the check with MEA-1 and MEA-2 and saved both; splitting MEA-1 again offered MEA-3 and MEA-4. A status-only change listed the status and renamed nothing; Back saved nothing. A new zone posted after its check as FAL-1; redrawing it from its card offered FAL-2. Mark alert sent on the Zone page showed Alert sent on the zone row and card, with the history kind Alert sent. Test data was restored afterward.

Not checked: phone width for the check box; Carve, Erase, Merge, and Remove overlap renames by hand (covered by the same code path).

## Tool strip at the pressed spot, and more Undo, 2026-12-20

Automated: 350 checks: 345 pass, 0 fail, 5 skipped. In the in-app browser at 375 and 1440 px, light and dark, as OEM: an empty-map press ringed the spot and opened the strip with its group names and a close ×; Sites, then Shelter, opened its report there; the × closed it; Measure line took the spot as its first point; Esc and Select closed it. Accepting a request offered Undo, which put it back and said Undone. A two-button message (View it, Undo) fit at both widths. Test data was restored afterward.

Not checked by hand: each Undo added to Edit details, location, contacts, assign, reassign, and road lines (covered by source checks only).

## Every action in the map press menu, 2026-12-20

Automated: 349 checks: 344 pass, 0 fail, 5 skipped. In the in-app browser at 375 and 1440 px, light and dark: listed the popup for every workspace (Viewer opens none) and compared it with New activity and the map tools; OEM and Road & Bridge also list Draw evac zone from here (OEM) and Closed or Restricted point and stretch. Closed stretch from here started on Main Ave at the pressed spot, and Draw evac zone from here placed the first corner; both were put away without saving. The map buttons hide while the menu is open and return when it closes.

## Remove pin inside the Location box, 2026-12-20

Automated: 349 checks: 344 pass, 0 fail, 5 skipped. In the in-app browser at 375 and 1440 px, light and dark: the × shows inside the box once there is a pin or an address, clears both, and puts the cursor back in the box; it also shows on the Road crew report form. Nothing was saved or sent.

## Map press and Remove pin, 2026-12-20

Automated: 349 checks: 344 pass, 0 fail, 5 skipped. A new check covers the empty-map press and the Remove pin button.

In the in-app browser at 375 and 1440 px, light and dark, as OEM: an empty-map press opened Selected location with New activity here, Shelter, POD, Check-in location, Staging area, and Other issue; Shelter opened its report with the pin and nearest place; a second press moved the pin; Remove pin, in the Location row, cleared the pin and the address; pressing the map to close the popup opened nothing new. Nothing was saved.

Not checked: touch screens, Safari, Firefox.

## Evacuation zone from a message, and all account names, 2026-12-20

Automated: 348 checks: 343 pass, 0 fail, 5 skipped. New checks cover every workspace's account names, Viewer shown without a name, and the flag and save code for a zone from a message.

In the in-app browser at 1440 px: Radio Room posted an evacuation request for a place; OEM pressed Create evacuation zone, the Zone page opened near it with Linked to, a four-corner outline was saved, and the message was on the new zone's card. The picker listed the new names, with Viewer (view only) alone. Test data was restored.

## Account names, 2026-12-20

Automated: 346 checks: 341 pass, 0 fail, 5 skipped. Checks now expect First L. (Department), cover Matthew R., Ben R., and Rob F., and show older saved names as the new accounts.

In the in-app browser at 1440 px, light and dark: `#oem/2` opened as Ben R.; the picker listed every account; Ben R. accepted a Call Center request; Call Center saw In progress: Ben R. (OEM) on the label and change line. Older sample entries in this browser showed Matthew R. (OEM), Casey M. (Call Center), and so on. Test data was restored.

## Who has a request, pin list marks, Public view toggle, 2026-12-20

Automated: 346 checks: 341 pass, 0 fail, 5 skipped (known wording misses). A new check covers In progress: you, the accepting account as seen by its own department and by OEM, and Completed by. Alert areas and assigning to a named person were built, then removed at the owner's request, with their checks.

In the in-app browser at 1440 px: OEM accepted a Call Center request and saw In progress: you; Call Center saw the accepting account on the card. A shared pin listed Urgent and Public on the right rows, and Public view showed off and on. The Zone page no longer has Alert area. Test data was restored.

Not checked: phones, Safari, Firefox.

## LPCAlert as a writing page, and public marks, 2026-12-20

Automated: 344 checks: 339 pass, 0 fail, 5 skipped (known wording misses). The checks that covered drafted wording were removed with it.

In the in-app browser at 390, 1024, and 1440 px, light and dark: wrote on both sides, put a street in at the cursor and undid it, pointed at a street to see it on the map, chose a zone, a pin, and an empty spot, logged an alert and undid it, cleared one side, and went through the tutorial step without losing typed words. Streets for the Hermosa zone and for a spot near CR 250 came from the live county layer. The Public tag, globe, and count matched in OEM, Road & Bridge, Call Center, and Viewer.

Not checked: pasting into Regroup or sending through IPAWS, how Regroup itself counts the prefix, real phones, Safari, Firefox. Street sides are worked out from the shape, so a street that wraps around a zone is listed on one side only.

## Zone page, LPCAlert page, and Regroup link, 2026-12-20

Automated: 342 checks: 337 pass, 0 fail, 5 skipped (known wording misses). The alert wording was checked for every type, action, and hazard with three places.

In the in-app browser at 390, 1024, 1250, 1300, and 1440 px: drew a zone with presses, dragged and added corners, saved, split, erased, merged, carved, and used point and radius (503 acres, the same as a true circle). Drafted alerts from a zone, typed over the limit, restored the wording, and logged one as sent; it landed on the zone's card. Other workspaces have no new tabs. Found and fixed: the zone form moved when counts arrived, the OEM header was too wide below 1300 px, the circle had too many corners to grab, and an avoid-the-area alert told people to go to a shelter.

Not checked: pasting into Regroup or sending through IPAWS, loading the map area file in Regroup, real phones, Safari, Firefox.

## Public on forms, and Remove pin, 2026-12-20

Automated: 323 checks: 318 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser at 1400 px, light and dark: Remove pin cleared the address, also when the lookup answered late; Public appeared only on OEM and Road & Bridge issue forms; a POD was posted as public and undone; a message became a public POD; a drawn zone was posted as public. Test data was restored. Not checked: real phones, Safari, Firefox.

## Key choices before the message, 2026-12-20

Automated: 322 checks: 317 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser: all 28 reports in every workspace were opened and their order listed; Crash was placed from the DECC map tools; typing with a choice focused went to the message; a status update form, a tutorial step, and the test forms were viewed; the evacuation form was viewed at 375 px dark. Test data was restored. Not checked: real phones, Safari, Firefox, screen readers.

## POD as its own activity type, 2026-12-20

Automated: 321 checks: 316 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser at 1400 px: a POD was placed from the map with two supplies and nothing typed, its supplies were changed, a POD was added at an open shelter as its own card, and a message was turned into a POD with its original text kept. The POD form was viewed at 375 px. Test data was restored. Not checked: real phones, Safari, Firefox.

## Grouped map tools, POD, and activity rows, 2026-12-20

The boxed cards first built here were replaced with flat rows, checked at 1400 px light and dark and 375 px light.

Automated: 320 checks: 315 pass, 0 fail, 5 skipped (known wording misses).

In the in-app browser: groups opened by mouse at 1400 px, a POD was placed by mouse and posted with nothing typed, a check-in location was posted, every workspace's groups were listed, the changed tutorial steps were followed by their arrows, and groups were opened by press at 375 px dark. The old GIS address opens OEM. Test data was restored.

Not checked: real phones, Safari, Firefox, screen readers. The GIS entries below describe a workspace that has since been removed.

## Public map, GIS workspace, and map symbols, 2026-12-20

Automated: 318 checks: 313 pass, 0 fail, 5 skipped (known wording misses). They cover who has the Public button, turning it on and off, the public map following status, ended and deleted issues, facts left out, looking back, drawn zones, damaged and older saved records, and every workspace's symbols.

In the in-app browser on the fall flood sample: nine issues were turned on as OEM, one off and on again; Road & Bridge had the button on a road and not on an evacuation zone; GIS was switched between Internal and Public, with its pins, search, and legend; symbols were tried as OEM and Call Center; the two tutorial steps were followed by their arrows. 1400 px light and 375 px dark. Test data was restored.

Found and fixed: a closed or sent report left its pin on the map; the phone map search box was squeezed; an issue with no location was said to be on the map.

Not checked: real phones (including press and hold), Safari, Firefox, screen readers.

## Forms, attachments, compact cards, zone and point tools, 2026-12-20

Automated: 309 checks: 304 pass, 0 fail, 5 skipped (known wording misses). Ten new ones cover who can draw a zone and its fields, zones that are not active, redrawing, odd shapes, county zones against drawn ones, damaged outlines, road points, senders on compact cards, sending only when the site answers, and attachment counts.

In headless Chrome with a throwaway profile, a simulated camera and location, and the server stopped: both forms opened, a report with a photo was saved, it was still waiting after the form was closed and reopened, and it sent once when the server returned. In the in-app browser with the server stopped, a waiting report sent by itself after it came back. Two photos enlarged on their card. A point on CR 240 and a four-field zone were made with mouse presses, the zone was made inactive and active again, and tutorial steps 27 (as far as the first press) and 29 were followed by their arrows. Desktop light; phone width (375 px) dark for the feed and zone form. On the fall flood sample at 1400 px, the first 16 cards went from 147 px to 113 px tall on average.

Found and fixed: the zone bar grew after the first press and shifted the map; the zone form hid the outline.

Not checked: real phones, Safari, Firefox, redrawing an outline by mouse, and delivery between devices, which is not possible yet.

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
