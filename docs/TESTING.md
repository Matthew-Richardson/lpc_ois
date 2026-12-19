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

## Recommended next automation step

Add an unattended Playwright suite when browser CI is the next authorized task. Keep the same scenarios and run Chromium first, using a dedicated preview port, isolated contexts, pinned local Leaflet test assets, and mocked tiles/geocoding. Playwright's [webServer option](https://playwright.dev/docs/test-webserver) can launch the existing preview; its [best practices](https://playwright.dev/docs/best-practices) recommend isolated tests of user-visible behavior. Avoid fragile basemap pixel snapshots and arbitrary sleeps.

Model tests, browser checks, and live external-service smoke checks should remain separately reported. A passing mocked test does not prove external-service availability. No CI workflow or deployment is configured.

For exports and the Address Book: open each ICS form from Export and from an entry's View record, type in a box, and print to PDF; download each CSV and confirm it holds no caller names or numbers; import the same contact file twice; add a contact as Viewer.

For places: start a shelter at a place that is already open and use the suggestion; add and end services, then Undo; set it to Full with another service still on; log a problem at the same spot and confirm the map shows one numbered pin.

## Watertower replay

1. Select Watertower Fire. Set Dates through May 6 at 23:59. Verify GO, GO and SET on the three zones, check Lake history, then clear Dates and confirm GO and Access.
2. Search for return notice as Call Center and select Evacuation zones. Verify both zones are visible. Search for Simpatico to narrow to one. Show all, then check that 9705550109 and 970-555-0109 each return two calls.
3. In Radio Room, locate the overnight request with hay and feed. Accept it. Use Report progress or result for a partial delivery, then a final result. Check OEM sees both states. In a fresh profile, accept and complete in the same minute without a result and verify the explicit note.
4. With Leaflet, check road and field report symbols at zoom 10, 12, 14 and 16, then zoom out. Open a numbered marker on a narrow map. Scroll to the last option and open it. Confirm the popup stays inside the map and viewport. Confirm a closed road or fire leads any shared pin, the amber ring shows when a field report is inside, and evacuation labels stay near their zones. Rest the mouse on a numbered pin: the list appears, stays while the mouse is on it, and closes after leaving.

Test forms: open each link in the yellow band, send with the fewest choices, and confirm the message reaches OEM and the crew report waits under Field reports to review. On a phone, use the camera and allow location; then refuse location and place the pin by hand. Approve one, undo it, and reject one.

## Offline forms

Use Chrome with a disposable profile. Restart `scripts/preview.py` if it was started before `sw.js` existed. Open Road crew report and wait for "Works without signal on this device." Stop the server and turn on Offline in the browser's developer tools. Reload: the form opens. Send a report: it says "Saved, not sent yet", and reloading still shows it waiting. Start the server and turn Offline off: it sends once. `#oem` must not open while the server is stopped.

## Road stretches and approval without a location

1. As Road & Bridge and as OEM: Mark road, Closed stretch, press two points on CR 203. The line follows the road, and its road issue comes to the front with the road name and status filled in, with no request made. Undo removes both. Other workspaces see lines but have no Mark road button.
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
