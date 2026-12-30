# Testing LPC OIS

## Run automated checks

```sh
python3 scripts/check.py
```

Requires Python 3.9+ and Node 18+. The launcher uses `node` on PATH, `LPC_NODE` if set, or the bundled Codex runtime when present. No npm install is required. It runs Node's built-in test runner and `git diff --check`.

The suite executes the actual inline application script in an isolated VM with mocked localStorage and a minimal DOM. It covers 36 named emergency-management scenarios, 50 trigger scenarios (what a message should prompt), 45 other wordings, and 128 permission, workflow, and reliability checks. Five of the 45 wordings are known misses, marked `knownMiss` and reported as skipped. Marker tests exercise the application's marker-selection rules using marker stubs; they do not replace real Leaflet/browser checks. Each scenario validates its outcome and persistence/reload behavior; association cases also assert original identity/content preservation.

- [Scenario inputs](../tests/scenarios.json)
- [Trigger scenarios](../tests/triggers.json) and [other wordings](../tests/wording.json)
- [Executable tests](../tests/model.test.cjs)
- [Executed QA results and workflow evaluation](QA_RESULTS.md)
- [Acceptance criteria and comparator research](DESIGN_REVIEW.md)

## Browser workflow checks

Start a separate origin so test data never mixes with the normal preview:

```sh
python3 scripts/preview.py --port 8002
```

Open http://127.0.0.1:8002 in a disposable browser context. For each workspace, confirm only its own tools appear. File the primary report with and without help needed, check suggested departments, then post an update and try each tab. Confirm wording suggestions appear and can be ignored. Press the log button. As OEM, create an evacuation zone from a radio message and add another message to an open issue, with Undo; repeat from a map popup and while another window posts. Confirm unverified crew reports appear in the feed only for Road & Bridge. With two windows open, confirm new and changed cards appear and flash in the other one, typing is kept, and an open post updates. Ask a department for help and confirm it is pinned for them and visible to everyone else; test On it, Done, answers, ask someone else, and Undo. Open every card group and option, step back with Esc, and move with the arrow keys. Confirm Undo takes back a fresh post and returns it as a draft, an issue without a place can still be shared, and the map key matches the markers showing. Confirm an issue's updates stay on one card. Press each big-picture count and confirm the feed and map narrow together. Test a Radio Room message with a named person, Validate report (all four results), address suggestions and Find with a real road, dragging the pin, starting an action from an empty map spot, marker popup buttons, Move pin and Add to map, point picking from a card panel, issue updates and Change, the Viewer having no edit controls, two workspaces open in two windows, keyboard operation, and narrow-screen wrapping. Confirm original report content and authorship remain intact and several linked reports share an issue marker.

Check that each active evacuation pin has an outline and counts, that blocking the county service shows "unavailable" and nothing else breaks, and that outlines follow a status change. Measure a distance, an area, and a radius, pressing on top of a pin and an outline too. Create an issue with no location and with an unknown place: each posts on the first press. Print a summary with and without dates and check that caller names and numbers are absent. On a phone width, use the Map button both ways. Turn Dates on and off with the same button. Switch light and dark on every workspace and map background. Change a status, details, and a location, each with Urgent, and confirm the card names the exact change. Log an Incident start and end as OEM, with an earlier time, and confirm no other workspace offers them. Filter by Dates, typed and from a logged incident, then Show all activity. Turn on each item in Layers at county and street zoom, press a live zone and closure, and block the network to see Unavailable right now.

For the unavailable-map fallback:

```sh
python3 scripts/preview.py --port 8003 --offline
```

This preview adds a Content Security Policy that blocks external resources. It does not change the saved application file. Confirm the fallback is visible, map search does not navigate away or lose a draft, and a report can still save. Expected CSP console messages in this mode are not application errors. Stop test servers with Ctrl+C.

Never clear the user's normal storage to run a test. Use made-up records only, apart from the public flood sample. Changing port or hostname changes the storage origin. Preserve legacy storage keys and values in compatibility fixtures.

## Who has a request

1. Call Center asks Road & Bridge for help. As OEM or Road & Bridge, press Accept: your card says In progress: you.
2. Switch to Call Center: the card, its change line, and the pin say In progress: Ben R. (OEM) (or whoever accepted). Complete it: Completed by, with the name.
3. Radio Room posts a message asking for an evacuation zone with a place. As OEM, press Create evacuation zone on it: the Zone page opens near it with Linked to. Draw and save: the message is on the zone's card.
4. Open `#oem/2`: the picker shows OEM (admin): Ben R. Older entries show the new names, and their saved records are unchanged.

## Recommended next automation step

Add an unattended Playwright suite when browser CI is the next authorized task. Keep the same scenarios and run Chromium first, using a dedicated preview port, isolated contexts, pinned local Leaflet test assets, and mocked tiles/geocoding. Playwright's [webServer option](https://playwright.dev/docs/test-webserver) can launch the existing preview; its [best practices](https://playwright.dev/docs/best-practices) recommend isolated tests of user-visible behavior. Avoid fragile basemap pixel snapshots and arbitrary sleeps.

Model tests, browser checks, and live external-service smoke checks should remain separately reported. A passing mocked test does not prove external-service availability. No CI workflow or deployment is configured.

For exports and the Address Book: open each ICS form from Export and from an entry's View record, type in a box, and print to PDF; download each CSV and confirm it holds no caller names or numbers; import the same contact file twice; add a contact as Viewer.

For places: start a shelter at a place that is already open and use the suggestion; change what the place is, then Undo; start a POD from its tab and from the map, pick supplies, add and end supplies, then Undo; turn a message into a POD; put a POD at an open shelter and confirm both cards stay separate; set it to Full with another service still on; log a problem at the same spot and confirm the map shows one numbered pin.

## Watertower replay

1. Select Watertower Fire. Set Dates through May 6 at 23:59. Verify GO, GO and SET on the three zones, check Lake history, then clear Dates and confirm GO and Access.
2. Search for return notice as Call Center and select Evacuation zones. Verify both zones are visible. Search for Simpatico to narrow to one. Show all, then check that 9705550109 and 970-555-0109 each return two calls.
3. In Radio Room, locate the overnight request with hay and feed. Accept it. Use Report progress or result for a partial delivery, then a final result. Check OEM sees both states. In a fresh profile, accept and complete in the same minute without a result and verify the explicit note.
4. With Leaflet, check road and field report symbols at zoom 10, 12, 14 and 16, then zoom out. Open a numbered marker on a narrow map. Scroll to the last option and open it. Confirm the popup stays inside the map and viewport. Confirm a closed road or fire leads any shared pin, the amber ring shows when a field report is inside, and evacuation labels stay near their zones. Rest the mouse on a numbered pin: the list appears, stays while the mouse is on it, and closes after leaving.

Test forms: open each link in the yellow band, send with the fewest choices, and confirm the message reaches OEM and the crew report waits under Field reports to review. On a phone, use the camera and allow location; then refuse location and type the place. Approve one, undo it, and reject one.

## Offline forms

Use Chrome with a disposable profile. Restart `scripts/preview.py` if it was started before `sw.js` existed. Open Road crew report and wait for "Works without signal too." Stop the server and turn on Offline in the browser's developer tools. Reload: the form opens. Send a report: it says "Saved on this device. Not sent yet", and reloading still shows it waiting. Start the server and turn Offline off: it sends once. `#oem` must not open while the server is stopped.

## Road stretches and approval without a location

1. As Road & Bridge and as OEM: Mark road, Closed under Stretch, press two points on CR 203. The line follows the road, and its road issue comes to the front with the road name and status filled in, with no request made. Undo removes both. Other workspaces see lines but have no Mark road button.
2. Mark a second stretch on the same road. It is its own issue (#2). Group with another road issue: the same road is listed first. Both lines and all entries are then on one card, counts drop by one, and Undo brings both back. Dates set before the grouping shows both.
3. On a road issue, Map location, Mark road stretch. Change the issue's status: the line changes color, and leaves when the road opens.
4. Send a crew report with only a typed place. Approve asks for the spot; Cancel leaves it waiting; Approve without a location opens the issue as Not on map.

## End pins and Crisis Track

1. Mark a stretch. Both end pins and the issue's pin open the same card. Zoom far out: the end pins go away.
2. Export, Crisis Track (road issues), as Road & Bridge or OEM only. The first characters are `latitude,`. There are no shelters, zones, costs, or dimensions.
3. Not yet tested: importing the file into Crisis Track itself.

## Delete and restore

1. As OEM, on an issue, a report, and a message: View record, Delete, with and without a reason. It leaves the map, list, counts, and Open requests, and Undo brings it back.
2. Press Deleted: the card says who, when, and why, and offers only Restore, Summary, and Activity history. Restore returns its pin, status, and open requests.
3. Activity history, Delete entry: the entry is crossed out there and gone from the card. The initial entry has no such button.
4. Other workspaces have no Delete, Restore, or Deleted. Searching still finds the record, marked Deleted.
5. Set Dates before the deletion: the record shows as it was. The activity CSV has a Deleted column; other exports leave it out.

## A record picked on the map

1. Scroll well down the feed and press a pin. Its card stands over the list, the pin is ringed, and the page does not move. Back to list returns to the same place.
2. Try a zone outline, a marked road, an end pin, and a row in a shared pin.
3. Type in an update, then press another pin. The text and its card stay in front.
4. Submit the update. The card stays in front and shows the change.
5. Press Esc, the dimmed list, a count, and another workspace. Each puts the card away.

## Tutorial

1. Note a few records, press Tutorial, and finish it by pressing only what the arrow points at. Each Try it turns to Done. Skip works on any step.
2. On each step the page is dim except the part being taught, and no arrow label covers what it points at. Presses on dimmed parts still work.
3. Press something else partway through a step. The arrow moves to the next thing needed.
4. Scroll the target out of view. The arrow moves to the top or bottom edge and points toward it.
5. Exit partway and reopen: it returns to the same step. Start over goes to step 1.
6. After Exit, the real records, workspace, and drafts are as they were.
7. Start as Viewer. Posting steps use another workspace, named beside Practice records. Exit returns to Viewer.
8. In Who can do what, press each workspace and compare the list with what the page below offers.
9. Repeat at 375 px and in dark mode. The test forms do not show Tutorial.

## Drawn zones, road points, attachments, and the form status box

1. As OEM: Activity has no Evacuation zone tab, Evac zone map tool, or Redraw zone outline. A message that calls for a zone offers Create evacuation zone, which opens the Zone page; Track as issue shows Draw it on the Zone page.
2. Save a zone on the Zone page as Public and one as Not public: both are on the internal map, and only the first is in Public view.
3. A zone's pin and name sit inside its outline at every zoom.
4. Mark road, Closed under Point, press a road: one issue with the road name and no line.
5. Send a crew report with two photos. They show on the card, the map popup, and Activity history, and enlarge when pressed.
6. On the form: Test: try it without signal, send, then Turn signal back on. The page changes to Sent by itself. Repeat by stopping the server: it sends within about 20 seconds of the server returning.

## Public map and map symbols

1. As OEM: press any active issue's card, then Public: off. It turns teal, says Public: on, and has Undo. The card gets a Public tag, its pin a globe, and On public map counts it. A message has no Public button.
2. As Road & Bridge: the button is on road issues only. Other workspaces do not have it.
3. Change the status of a public road: the public map shows the new status. Reopen or delete it: it leaves.
4. Press Public view: a public pin shows no description, contact, or caller.
5. In each workspace: open every report. Key choices, location, and Urgent are above the message, and Submit is last. With a choice focused, type a letter: it goes to the message. Then rest the mouse on the tool strip (names show), then on each group (it opens, and closes when the mouse leaves). Choose each tool, then press the map: the right report opens with type and place filled in. Choose a tool twice, Esc, and Select: each puts it away. Place a POD and a Check-in location: each has its own name and picture. On a phone, names always show and a press opens a group.
6. With Select on, press an empty spot: a ring marks it and the map tool strip opens in place with its group names, At this spot with a close ×, and Issue here and Activity here on top. Sites, then Shelter, opens its report with the pin there; Closed (stretch) starts at that spot; Measure takes it as the first point. The ×, Esc, or Select closes the strip. 7. Accept a request, assign or reassign one, Track as issue, Edit details, change a location, log an update, add a contact: each message offers Undo, which puts it back; after another change, Undo says something has changed. With a report open, press the map: the pin moves. The red × inside the Location box (Remove pin) clears the pin and the address. Press the map to close a popup: nothing new opens. Close a report that has a pin: the pin goes away.

## Zone page and LPCAlert

1. Only OEM sees Zone, LPCAlert, and Links. Links lists Regroup, lpcgov.org, and readylaplata.org, each in a new tab; choosing one, pressing elsewhere, or Esc closes it. Check it at 375 px.
2. Zone: draw a polygon, move a corner, add one from a small dot, Undo, Redo, then Save zone. It shows in Activity, and Undo takes it back.
3. Point + radius: choose a distance, press the map, and compare the acres with a circle of that size.
4. Split with line, Erase area, Merge zones, and Carve new zone: the total acres add up, and each zone's Activity history says what happened.
5. From a zone's card: Map location, Edit in Zone; View record, Write public alert.
6. LPCAlert: both boxes start empty. Press a zone: its streets are listed by side. Type, then press a street: it goes in at the cursor, and Ctrl+Z or Command+Z takes it out. Press an empty spot on the map: the nearest streets are listed and the words stay.
7. Switch to IPAWS and back, and reload: the words stay. Copy: the LPCAlerts prefix is counted but not copied. A curly quote or long dash shows a note.
8. Log as sent adds one OEM log entry to the zone, with Undo.
9. A shared pin with an urgent or public record: hover or press it, and that row shows Urgent or Public. Public view: a teal globe when off, solid with a check when on.

### Zone checks, numbers, and alert sent

1. Zone page: draw a polygon and double-click the last corner: the outline closes.
2. Save zone shows Check before saving. Back returns to the form with nothing saved; Save saves.
3. Split a zone: the check names both parts with the next unused numbers (for example MEA-1 and MEA-2); split one again and both parts get new numbers..
4. Change only the status: the check lists the status change and renames nothing.
5. As OEM, change a zone's status from its card and from the Zone page: it saves at once, then asks Was the LPCAlert sent for the new status, even if one was sent for the last status. Close the question: it stays on the card as the next step. Each answer changes the tag; Undo of the status brings back the earlier answer. Lifting a zone asks too. Other departments are never asked. As OEM, accept a request on an active zone and press Complete: it asks Was the LPCAlert sent? Yes marks the alert and completes it, and one Undo reverses both; Not yet opens LPCAlert with the zone and the request stays open; No alert needed completes it. As Road & Bridge, Complete asks nothing. Mark alert sent on a zone card (Update) or on the Zone page: the card and zone row say Alert sent with the time; Undo removes it. Before that, an active zone card says No alert sent (amber unless Planning).

### Dashboard

1. As OEM press the screen button beside Dark mode. The counts match Activity, everything fits without scrolling, and lists with more rows say 1 of N and turn by themselves. Every evacuation zone shows at once unless there are too many for the screen.
2. Leave the mouse still for 6 seconds: the buttons and pointer hide. Move it: Full screen and Exit dashboard return. Esc exits, and light or dark is as it was.
3. Change a record in another tab of the same browser: the dashboard follows within 5 seconds. Reload at `#oem/dashboard`: it opens again. Other workspaces have no button.
4. Check 1920 × 1080 and 3840 × 2160.

### Incident page

1. As OEM press Incident (top right, beside Tutorial). The active incident is listed with its level buttons. Start an incident with only a hazard: it is named by hazard and date, at Monitor. Undo removes it.
2. Press Partial activation, then Monitor: each posts once with Undo; the card names the latest change, who, and when. Close incident moves it under Closed. Two incidents can be active at once.
3. As DECC the page works the same; a level change names Kati F. (DECC). Other workspaces have no Incident button and cannot post incident entries. The OEM log form offers only Decision, Action, Briefing, and Coordination.

### Issue and Activity

1. In every workspace two buttons show, each listing its types. Issue opens on the issue form, Activity on the usual report. Types are tabs; with only one there are no tabs. Viewer has neither.
2. Type a message, then switch between Issue and Activity: the words carry over. Submit: neither button says Draft not submitted.
3. As Call Center start a Road closure: it is assigned to Road & Bridge, and Call Center can update it but not change its status. Undo returns the draft.
4. Press an empty spot on the map: Issue here and Activity here each open their form pinned there. Check 375 px and dark mode.

### Password managers

With 1Password on, and in Safari with Apple Passwords and Contacts AutoFill on: click into Location, Name, the map search, the message, a contact's name, phone, and email, and the Incident name. No icon or suggestion list should cover the box. The IMT message may still suggest the sender's own name, phone, and email.

### General location

With a pin set, press No pin beside the red × in Location, or the × beside the pin on the map (dragging the pin, or pressing the pin itself, must not remove it): the pin leaves the map, the words stay, and the form says No pin. Edit the words and submit: nothing is pinned and an issue says Not on map. Turn a message logged this way into an issue: still no pin. Add location on its card pins it. On a pinned card, Edit location, the same button, then Save shows Map pin removed, with Undo.

### Map search

Use a public agency as the owner. Type part of an address (1061 E 2nd, 1101 County Road 205), a parcel number with and without dashes, an account number, and an owner's name in any word order: suggestions name what each is. Choosing one outlines the parcel with its facts; closing the popup removes the outline. An owner with several parcels lists them all. Arrow keys move, Esc closes, Enter searches roads and places too. While a report is picking its location, a choice sets the pin; on LPCAlert it sets the spot. With the county blocked, issues and Enter still work. Check 375 px.

### County photo and layer groups

Refresh: the whole county boundary is in view and centered, and Whole county returns to the same view from anywhere (check 375 px). The map opens on Aerial with the county boundary (which stays on with Street and Topo) and roads; public lands and tribal lands show from zoom 14, dark parcel lines and address dots from 15, and address numbers from 17. Zooming never leaves stretched roads or labels behind. Street and Topo drop those five and Aerial brings back the ones that were on. In Layers, turn each of the 14 groups on and off, open its layers, and check that symbols show, that a layer needing a closer view says Zoom in, and that a failed one says Some of it did not load. Repeat in dark mode and at 375 px.

### Open in LPC GIS

Press a pin, a shared pin, an evacuation zone, a marked road's end pin, a live county layer, and a point on Critical: each popup has Open in LPC GIS, which opens the county map in a new tab at that spot (a zone fits its outline). Public view does not have it.

### Photos that carry their report

1. On Android or a computer, open Road crew report. Take a photo, press Next, choose a type, press Next, then Send report: the backup goes to the device's downloads. Open the file's info in a photo app: place, time, and description are there. Repeat with no photo: the backup is a text file. On an iPhone, press Save backup to this device, then Save Image.
1. Close the page halfway through Info and open it again: photos and answers are back on the same step. Start over clears them. Refuse location: photos still work, and Send asks for a location; typing where you are is enough.
2. On an iPhone, Save photos to this phone opens the share sheet; Save Image puts them in Photos. Cancel leaves the button. Needs a real iPhone and HTTPS.
3. Email a saved photo and, as Road & Bridge on another device, press Issue, Add photos: type, place, cause, lanes, urgent, and description fill in, only where blank. On an existing road issue use Update, Add photos.
4. Add the same photo again: it says Already in the records and is not added. A photo with nothing inside still adds, with the issue's place marked as placed on the map.

### Open and last 24 hours

1. Press Open and last 24 hours: the feed title says the same, and the button is solid with an ×. Older routine reports leave; active issues, open requests, crew reports to review, and anything from the last day stay.
2. Choose a range in Dates: it turns off and hides. Clear Dates: it is back. Show all activity also turns it off.
3. The counts are on their own rows; Dates, Open and last 24 hours, Export, and the department log button are on one row below a thin line, with the log button at the right. Check at 1440 px and 375 px in every workspace that posts, and in Viewer (no log button).

### Blank test incident

1. Press + New: no activity, empty map, sample Address Book. Post an entry, press + New again: blank, with Bring back the last one, which returns that entry. Current · Fall flood is unchanged.

### Critical page

1. Every workspace has Critical; only OEM sees Import a layer.
2. Six group rows, each On, Off, or n of n. Layers opens one group's layers and closes the others. Turn on Water wells or Gas wells: they say zoom in until zoomed in, then load for the part in view.
2a. Press a zone in Activity on this map: Near lists what is inside the outline. Press a road closure's pin: Near lists what is within ½ mile with the closest names and distances, and a dashed ring; ¼ and 1 mile change it. Pressing a result line fits the map to it; × closes it.
3. Hover and press an infrastructure dot: its name and facts. Press an activity pin: the popup offers Show in Activity, which opens the card in front.
4. Show activity off hides the records; pressing a row in the list turns it back on and finds that record.
5. As OEM, import a small GeoJSON and a CSV with latitude and longitude: each shows with a count and a remove ×; Undo works for import and remove. A file in another coordinate system is refused with a reason.
6. Repeat at 375 px (map first, then the list) and in light mode.
