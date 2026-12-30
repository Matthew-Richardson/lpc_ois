# Current architecture

Updated 2026-12-18 after the terminology update. The app is a single static HTML file, plus a small `sw.js` for offline forms. Supporting documentation, a loopback preview, and automated model tests live alongside it. See QA_RESULTS.md for executed evidence.

The Test incident buttons use the test query parameter (wildfire, flood, mci or watertower) and retain the workspace hash. Each fictional dataset uses its own lpc-ois-demo-v2-test- key suffix, skips legacy migration and seeds once from testIncident. The default key and stored records remain unchanged. Incident dates still filter records within each dataset.

## Dated activity and map rendering

With a To time, feedModel reconstructs status, edits, recorded links, verification and request steps through the selected minute. The display uses copies and leaves the saved model alone. The projection is reused until the record set or end time changes. Cards changed after that cutoff show their earlier summary and history. Editing uses the current record after clearing Dates. A start time restricts which cards have activity in the period. Historical reconstruction depends on available change history. Print summary retains its explicitly current handoff section. The dated ICS and issue exports use the period end.

pinGroups first groups records at the same place, then checks projected marker spacing on each zoom. Nearby places share a temporary marker without changing coordinates or linking records. `rankOf` orders each group, so the most serious record leads. Evacuation pins stay separate; `spreadPins` leaves each on its zone unless another pin is there, then moves it to the closest clear spot. A scrollable popup adapts to the available map and viewport height.

## Runtime and files

| Component | Implementation |
| --- | --- |
| Application | One static index.html (and sw.js for offline forms) with inline CSS, HTML shell, JavaScript, and exercise fixtures |
| UI | DOM rendering, forms, inline SVG symbols, event handlers; no dialogs; no framework or routing library |
| State | Global `db` for persisted data; `state` for the selected big-picture group, department-log filter, search, recently changed cards, drafts, map, markers; `role` and `person` for the current workspace |
| Persistence | JSON in localStorage, key `lpc-ois-demo-v2`; v1 migration supported |
| Map | Leaflet 1.9.4 from unpkg; OpenStreetMap raster tiles |
| Map search suggestions | POST queries to the county's public parcel and address layers (`countyAsks` builds them, `countyFinds` runs them); read only, nothing saved |
| Address lookup | Browser fetch to ArcGIS World GeocodeServer (suggest, find, reverse); no configured credentials |
| Development | Python standard-library loopback HTTP server; optional offline simulation; no build process |
| Tests | Node built-in runner, 36 scenario fixtures plus permission and reliability checks; separate real-browser QA |
| Server-side application | None: no API, authentication, shared storage, or synchronization |

```mermaid
flowchart LR
  UI[Entry form / card panel] --> Model[Model functions]
  Model --> Save[save]
  Save --> Storage[(Browser localStorage)]
  Save --> DB[In-memory db]
  DB --> Log[Shared feed / card details]
  DB --> Map[Leaflet markers]
  External[Leaflet CDN / OSM tiles / Esri geocoder] --> Map
```

## Data model

- `features`: operational issues/records. IDs, department, title, type, description, location text, optional latitude/longitude, status, active flag, incident, and timestamps. The code's “feature” corresponds to an operational issue in product language.
- `activities`: reports and historical events. IDs, optional `featureId`, original description, author identity, department, occurred/created times, optional coordinates, incident, and significance. A request is an activity with `message: true` and a recipient in `to`; optional fields are `attention`, `from`, `callback`, and `replyTo` (the first item in the conversation). Replies are shared updates and never count as requests, including older ones saved with `message: true`. `acceptedAt`/`acceptedBy` record On it, `handledAt`/`handledBy` mark it done, and `requestHistory` keeps every step, the department that took it, and any note. Asking another department changes `to` and clears the named person and On it. `attributes` on activities and issues holds optional details; `ATTRS` lists every allowed key and fixed choice. Older messages without `to` belong to OEM; older `acknowledgedAt` values still show as Received. Crew reports are activities with source `SURVEY_FIELD`; they are unverified until `verifiedAt`, `verifiedBy`, and `verifiedOutcome` (record, link, log, invalid) are set. Several reports can reference one feature; an unlinked report is valid.
- `incidents`, and `incidentId` on records: left from an earlier version that tagged records to an active incident. Kept as saved, not read or written. Incident start and end are now activities with `attributes.logType`; `incidentSpans` pairs each start with the next end of the same name. `state.from` and `state.to` hold the date range, and `inDates` applies it to a card if any of its records falls inside.
- `floodSampleV1` and `floodStartV1`: set once `seedFlood` and `seedFloodStart` have added the sample and its Incident start entry. `callerName` and `callerPhone` replace the older combined `callback`, which still displays.
- `intake`: raw fictional submissions, including claimed reporter and original content. `logSubmissions` creates activities identified by `submissionId`, then marks the intake row logged. Repeated imports do not duplicate entries; rejected rows are not imported.
- `contacts`: the Address Book, an optional list. Each has any of `contactFields`, `dept`, who added it, `history` of earlier values, and `removedAt` when hidden. `contactSampleV1` marks that the made-up examples were added once.
- `linkHistory`: association changes stored on the activity, including prior link/location/coordinates, actor, timestamp, new feature ID, and new location/coordinates. Older entries remain readable when newer fields are absent.
- Dataset flags (`exerciseDatasetV1`, `simpleReviewExamplesV1`, `departmentWorkspacesV1`, plus retained legacy fields) prevent repeated fixture expansion. Historical confirmation, release, and public fields remain but do not drive active approval or publishing UI.

## Main code paths

`load` validates v2 data, otherwise attempts v1 migration, otherwise clones the seed only when storage is absent. Malformed or inaccessible storage returns an empty read-only model with a persistent warning, preserving original stored bytes. `boot` prepares exercise data/imports on a clone and only adopts it after successful save. Fresh examples use confirmed-only wording; saved historical records remain unchanged.

`makeActivity`, `associateActivity`, `updateFeature`, `setHandled`, `acceptRequest`, `passRequest`, `replyActivity`, and `verifyCrew` check the current role, clone the model and return a changed copy or null. `save` compares the latest stored JSON with the last-read snapshot, writes localStorage, then assigns `db`. When another tab saves, `syncTabs` loads its valid records and leaves text being typed alone; damaged or removed storage blocks saving. A write conflict or failed write also blocks further saves in that tab. This is optimistic protection, not a transactional multi-user backend. UI handlers render rows and refresh markers after successful saves. Model functions still depend on globals such as the demo actor and clock; they are not independent modules.

`makeActivity` requires a nonblank description, or choices that `autoText` can turn into one (the activity is then marked `auto`). Creating a new issue additionally requires a supported kind. Location is optional; `issueTitle` writes "Location not given" until there is one. `associateActivity` can link/unlink or create an issue while preserving original report identity/content and recording link history; unchanged associations do not add history noise. A department may also set the location of its own message without changing its link. Report details expose association history. Record updates retain structured before/after field changes. `updateFeature` validates coordinate pairs and appends an activity audit entry. Open, Resolved, Closed out, Withdrawn, and Returned statuses mark records inactive; other accepted statuses keep them active.

`desks` defines each workspace's forms. The first entry is its primary report, with `log` naming its log filter; the rest are tabs under Issue or Activity. `lead` choices appear under Type, `attrs` under Details, and `fallback` is the issue type used when the wording gives none. `drawEntry` shows the Issue and Activity buttons or the open window (`state.composing`); the hidden `picked` field records which choices the person made, so automatic ones never override them. `suggest` maps a choice to the department that can usually help, until the person picks one. `open` lists sections shown from the start instead of behind a button. `kindChips` makes the report create an issue of the chosen type. Add or change a form there; no other code is needed. `render` builds the page and `drawEntry` the update form.

`requestStatus` names the account that accepted a request (`acceptedBy`) and the one that completed it (the last Done or Seen step in `requestHistory`), written by `who` as "Ben R. (OEM)". `people` holds the demo accounts per workspace (`staffNames`); `setRole(role, index)` picks one (Viewer has one unnamed account, shown as Viewer), from the workspace picker or `#oem/2`. `shownName` shows older saved names such as "Alex Morgan (OEM 1)" as that workspace's account without changing the record.

`cards` groups records for display only: an issue with every linked activity, or a standalone post with its replies. Nothing about grouping is stored. Each card sorts by its latest activity or request step. `groups` defines the big-picture strip (`drawStrip`); choosing one filters both `drawList` and `refreshMarkers`. `drawList` pins cards that need the current department, then shows the rest. `nextSteps` gives what a resting card and a map popup show. `menuFor` returns every group and option this person may use on a card, as data; `drawMenu` draws it, `openMenu` and `stepBack` move through it, and `menuKeys` handles the keyboard. `state.menu` holds the open group and `state.panel` the open form; `groupOf` ties each form to its group and `panelTitle` gives its title and purpose. Display names follow TERMINOLOGY.md; `stepText` and `requestStatus` translate stored words, which never change. To add an action, add it to `menuFor`. A question asked from a card stores `relatedActivityId`, so it and its answers stay on that card. `WORDS` holds the wording rules used by `guessHelp` (who to ask), `guessKind`/`suggestedKind` (issue type), `namedIssue` (an open issue named in the text), and `statusHint`; `trackStep` turns them into one button. `likelyIssues` ranks open issues by name, distance (about 2 km), shared place words, then recency. Creating goes through `associateActivity` (the creating department handles the issue; roads always belong to Road & Bridge) and marks a request to that department On it. `drawList` puts the open panel back after a live redraw so typing is kept. Form fields must not be named `find`, which would hide the form's lookup function. `inFeed` keeps unverified crew reports out of every feed but Road & Bridge's unless searched or chosen up top. `commit` saves and refreshes; `toast` confirms and offers Undo or View it. 

Live refresh: other windows in the same browser trigger the `storage` event; a 5-second check and window focus catch anything missed. `noteFresh` compares each card with what was last drawn, and `drawList` flashes the ones that changed. While a window is hidden, changes are counted in its title and flash when it is next seen. An open details panel is rebuilt with the latest; other panels are put back untouched so typing is kept. This is same-browser only; `syncTabs` is the single place a future shared server would deliver changes.

The small `can…` functions beside the model decide who may change what; the UI only hides controls the model would refuse. `slugs` maps each workspace to its address. Drafts are kept in memory per workspace and shortcut and are not durable across reloads.

`page` is `home`, `book`, or `form`. `setPage` switches and `render` draws it. `saveContact`, `removeContact`, and `importContacts` follow the same clone-and-return rule as the other model functions. `parseCSV`, `readContacts`, and `toCSV` handle files in the browser; nothing is uploaded.

`period` picks the dates for every export: the chosen dates, else the open or latest incident. `csvFiles` lists the CSV files and `icsForms` the forms. `formSheet` builds one ICS form as HTML from the records, `openForm` shows it, and `fillReport` copies it, with anything typed, to the print area. `countInside` returns address and parcel counts and the sum of `IMPACT`; `readyZones` lets exports wait up to 8 seconds for those totals.

## Map behavior

`refreshMarkers` renders active located issues plus located reports without a located parent issue. Reports linked to a located issue share its marker. A located inactive issue can be temporarily displayed via history/zoom. `located` validates finite coordinates and geographic bounds. Location text alone is allowed and does not create geometry.

`wirePlace` runs every location field, in the entry form and in card panels. Typing shows suggestions (existing issues first, then addresses); Enter or Find looks up the full text; a picked or device point gets its nearest address unless a description was already typed. Lookup is limited to the county area and drops whole-county and postal-code matches. Do not add "La Plata County" to the query: it makes short road names match the wrong place. If someone sends typed text that was never pinned, it is looked up once for at most 3 seconds (`pinOnce`). One clear match is pinned; otherwise it posts with the words alone. Typed `lat, lon` works without the map. The pin for the current form can be dragged. Within 400 m of an active issue, the form offers to attach the report to it.

A symbol (`mapSymbols`), a search result, a press on an empty spot, or a right-click (`state.toolsAt`, which opens the tool strip at that spot; `pick` hands the spot to whichever tool is chosen as its first press) starts an issue or activity with the location filled in. With a report open, a press on an empty spot calls the form's `placeAt`. Marker popups show the next step and an Actions button that opens the card. Markers have keyboard-accessible names and Enter/Space actions. `dot` draws markers with `badge`: squares for issues, circles for messages, a symbol from `GLYPHS`, and a color from `groups` (gray for ordinary messages). A purple dot means the issue has an open request. `drawKey` lists only the symbols showing. Completed requests and reports marked not valid leave the map but stay in the log. "Pick on map" leaves the form or panel in place and returns to it. Move pin saves at once and offers Undo. Lookups time out and stale responses are ignored. When Leaflet is unavailable the rest of the app still works. Evacuation examples are points, not polygons.

## Boundaries and remaining limitations

1. **Browser-local persistence:** data belongs to an origin and profile. There is no shared server, authentication, backup/export UI, or multi-user conflict resolution. Snapshot checks block known stale writes; truly simultaneous writers are not a supported operational collaboration model.
2. **Recovery:** damaged storage is preserved and writes are blocked with a warning. Recovery still requires inspecting/exporting the original browser data outside the app. Copy drafts before reloading; do not clear storage to troubleshoot.
3. **Legacy compatibility:** existing confirmation/public fields and historical wording are retained. Records from departments without a workspace (for example Public Health) stay visible in the log. No publishing UI exists.
4. **External availability:** Leaflet CDN, OSM tiles, and geocoding require network access. Saving geocoded results long term normally requires a licensed Esri account, which production use would need. Fallback paths are tested; service availability and geocoding accuracy are not guaranteed.
5. **Maintainability and tests:** model/rendering/fixtures remain inline and some functions use global actor/clock state. Node tests run real model functions with isolated stubs; browser workflows were checked separately in the in-app browser. No unattended browser CI or framework migration was added.
6. **Identity and confidentiality:** anyone can select any workspace. Role limits are enforced only in browser code and are not authentication. No real operational, patient, CJIS, or confidential resident data belongs in this prototype.

Public publishing remains excluded. ReadyLaPlata and county GIS data are read for map display only. Older plans in Git history do not expand current scope.

## Map layers

`mapLayers` adds the background and radar control. County layers: `liveLayers` fetch GeoJSON from the ArcGIS Online views behind ReadyLaPlata (`readyGIS`), and `countyGroups` lists the county map's groups as `id|name|starting zoom|opacity` (`*` marks what turning on a group shows; the ids are the county's and must be checked if it republishes a service). `countyPictures` combines layers of one service that look alike into one `export` image from `countyGIS`; `countyLegend` reads the county's symbols. `state.layers` holds what is on as `service:id`. `pickBase` changes the background and takes `photoLayers` with Aerial. Change `readyGIS` and `countyGIS` to point elsewhere. Nothing from them is saved. Panes: county images 340, live county data 420. `zoneLook` and `issueLook` hold the ReadyLaPlata colors. Radar is a WMS layer in its own pane (z-index 350), between the background (200) and the markers (650). `parties` builds the sender, receiver, and responder lines for Summary and Activity history.

## What changed, urgency, and theme

`cards` sets `last` (newest of anything, used for sorting) and `change` (newest entry or request step, leaving out open requests). `latest` turns `change` into the block on the card. `statusChange` reads `recordChanges`, or the words of older status entries. Urgent updates use the existing `priority` and `significant` fields on their own activity; a reassignment also records `priority` in `requestHistory`. An issue created as urgent has `priority` on the feature.

The theme is kept under its own key, `lpc-ois-theme`, apart from the records, and set before the page draws. In dark mode the street and topo tiles are darkened with a style filter; photos, radar, flood zones, and markers are not.

## Printed summary

`summaryHTML` builds the page from `cards`, `groups`, and the chosen dates; `printSummary` puts it in `#report`, which only the print styles show. Current tables describe the moment of printing; only the last table follows the dates. Caller name and number are never included, though a description may still name someone.

## Evacuation outlines and measuring

`areaOf(f)` picks the outline for an evacuation record: the live county zone (`county.zones`, from `liveData('zones')`, refreshed at most every 5 minutes) that contains the pin, then the record's own latest `outlines` entry (`{ring: [[lon, lat]], at, by, byId}`, drawn with `drawZone` or `setOutline`; `outlineOf` picks the one in use on the date being shown), then its entry in `exampleAreas`. County outlines are never stored. `spot(f)` gives a pin position to a zone that has only an outline. `drawAreas` draws them below the markers; pressing one acts like pressing its pin.

`countInside(rings)` asks the county's Parcel_Related service for two numbers: address points (layer 0) and parcels with an APN (layer 5). It sends only the outline, as a count-only query. `shrink` pulls the outline in 4 m first, because the service also counts parcels that only share an edge. Results are kept in `county.counts` until reload; a failure is retried after a minute. A mobile home park is usually one parcel with many addresses. Counts are address points, not people or occupied homes.

`taken(lat, lon)` decides who gets a press on the map: a form waiting for a location, then a measurement, then the ordinary action. Measurements use a sphere and flat-area math, good for estimates, not surveys.

Example outlines for Junction Creek, Durango Regency, Pine Winds, and Meadowbrook follow county parcels. Pine Winds and Meadowbrook were placed by matching county addresses (Hwy 140 and Hwy 172) and should be confirmed. Hermosa and Pine River Ranch are rough shapes from the public description and nearby addresses.

## Test forms and media

`?form=message` and `?form=crew` draw a standalone form instead of the workspaces (`drawPublicForm`). `submission` builds an intake row, and `receive` adds it and runs `logSubmissions`, so each is logged once with the raw row kept. Media files are stored in IndexedDB `lpc-ois-media` by id; activities hold `media: [{id, kind, added, lat, lon, by, accuracy}]`, where `by` is `device`, `photo`, or `pin`. `openCamera` takes photos and video with a live location; one taken before the location is known gets it when found (`found`). `drawCrewForm` keeps a draft under the record key plus `-draft`, with its files in the same store as `DRAFT-` plus the id, and the last 20 reports under `-mine`. `readExif` reads a chosen JPEG before it is redrawn, and `geotag` writes the place, time, and report into the saved photo (see What a photo file carries). Other open tabs pick a submission up through the storage event.

The form shares this browser's storage with the workspaces, so it is send-only by design, not by security. A real version needs a server that accepts submissions without giving access to records, with file storage, rate limits, and spam protection.

## Offline forms

`sw.js` is registered by the test forms with the scope `?form=`. It keeps the page and the Leaflet files it loads. Page requests try the network first and use the saved copy after a failure or 2.5 seconds. Reports wait in localStorage under the record key plus `-outbox`; photos and video wait in IndexedDB. `sendWaiting` runs when the form opens, on the browser's `online` event, and from Send now, and is safe to repeat because records are matched by ID. Today it saves into this browser's records; with shared storage, that one function becomes the send to the server. Photos and video will need to be uploaded there too.

`trySending` is the one place the forms send from. It asks the site for a HEAD reply first, because a phone can report a connection it does not have. It runs on open, `online`, focus, `pageshow`, visibility, and every 20 seconds while something waits. It cannot run with the form closed: Background Sync would allow that in Chrome on Android once there is a server, but not on iPhone.

## Public map

`features[].shareHistory` is an append-only list: `{at, by, byId, dept, show}`. The last entry is what counts (or the last one before the end date when looking back). Entries from an earlier version also have `note` and `view`; they are kept and ignored. `publicItems()` builds a stand-in for each active issue that is on, holding only the facts in `publicFacts`, and `drawPublic` draws only from those. `state.publicView` switches the map. A zone under a live county zone uses the county's outline. Turning it on or off does not change the record's update time or card order. A future connection to a public site should send `publicItems()` and nothing else.

## Zone page

`zonePage()` edits the same `Evacuation zone` features. `state.zed` holds the unsaved work: the outline (`rings`), points being pressed (`pts`), the tool in use (`op`), and undo steps. `saveZone(model, plan)` applies everything at once (details, new pieces, trimmed neighbors, merged zones) and returns a new model, or null. Each outline is `{ring, more?, at, by, byId}`; `more` holds further pieces or holes, and which is which follows from how they nest. Shape work (`shapes.join`, `both`, `cut`, `splitShape`) is done here with no library. County zones are read for their outlines only. `zoneFrom(aid)` opens a new outline with `aid`; `saveZed` then links that message to the new zone with `associateActivity` and accepts it with `acceptRequest` when it was a request.

## Incident page

Its button (`#incbtn`) sits in `header .right`, not in the page tabs. `drawPages` shows it by `incidentPages()` and wires it with the tabs.

`incidentPage` and `drawIncidents` read `incidentSpans()`, which pairs each Incident start with the next Incident end of the same name and collects Activation change entries (`attributes.incidentName`) between them; the latest change gives `level`. `startIncident`, `setLevel`, and `closeIncident` each call `makeActivity` for one OEM log entry and `undoToast`. `makeActivity` allows these three entry types only for OEM and DECC (`incidentPages`); DECC's entries are filed under DECC. `ATTRS.activation` and `ATTRS.hazard` hold the allowed values.

## Dashboard

`page === 'board'`. `showBoard(on)` adds or removes everything that belongs to the mode: the body class, dark theme, address, timers, idle hiding, and the screen wake lock where the browser allows it. `boardData()` builds the counts and rows from `cards()` and `groups`; `drawBoard()` draws them and `fitBoard()` measures the rows and pages them (`boardPages`). `refresh()` redraws it on any change, so it follows other tabs through `syncTabs`. The map is the ordinary one without the tool strip.

## Issue and Activity

`baseOf` sorts each entry in `desks[role]`: one with `kind` or `kindChips` is an issue, the rest are activities. `basesHTML` draws the two buttons at rest and above the open form; `startKey` picks the type to open (the one in use, then one with a draft, then the first). `canStartIssue` lets any operator start `startKinds` through `makeActivity`; `canCreateIssue` still governs turning a report into an issue. An earlier Simple view kept its setting under `lpc-ois-view`; that key is no longer read.

## What a photo file carries

`geotag(blob, x, details)` writes Exif into a JPEG: ImageDescription (readable text), Artist (crew name), DateTime and DateTimeOriginal with the time offset, GPS with accuracy, and UserComment holding JSON (`app: "LPC OIS"`, the photo's id, how it was placed, and `photoDetails`). `readExif` reads the place, time, and JSON back; `cleanDetails` keeps only known choices and short text. `readMedia` reads before it redraws the photo. A photo keeps its id, so `usedMedia` recognizes one already in the records and, if this device lacks the picture, stores it under that id. `backupFiles` builds the crew's copy from the saved report, and `saveBackup` downloads it, or uses the share sheet where `needsPress()` (iPhone and iPad). `storePhotos` puts files in IndexedDB and returns `mediaRow`s, which `makeActivity` accepts only from people who can verify crew reports. A media row may have `sender`, the crew name from the file.

## Open and last 24 hours

`state.recent` turns on `recentOk(c)` inside `inDates`, so the feed, counts, and map all follow it. A card passes if its issue is active, it has an open request, its crew report waits for review, or any of its entries, request steps, or link changes is within `recentHours` (24) of now. Choosing dates clears `state.recent`; Export and Print summary still read `state.from` and `state.to`. `drawStrip` puts the counts in `.counts` and Dates, this button, Export, and the department log button in `.tools`.

## Critical page

`criticalPage()` shows `mapCard()` with `#critical` beside it. `infraSets` lists the county layers as `[group, color, [[key, layer, label, {from, where, fields, r}]]]`; a number is a layer of `Hosted/Critical_Infrastructure/FeatureServer`, a string a path under `countyGIS`. `showInfra(x)` loads a small layer once (`state.infra.cache`) or a large one (`from`) for the map in view after each move, at most 2,000 features, and draws it on a canvas in pane `oisInfra` (z 430, under the record pins). `state.infra` also holds `on` (the layers shown), `count`, and `imports`; `keepInfra()` saves `on`, `imports`, and `acts` to localStorage `lpc-ois-critical`, apart from the records. `infraText(properties, layer)` gives a name and up to three facts. `infraFeatures(name, text)` reads GeoJSON or a CSV with latitude and longitude, keeps up to 12 short fields, and refuses coordinates that are not latitude and longitude. `infraNear(key)` finds the card's place (`nearPlace`: a zone's outline, thinned to about 300 corners, or the pin) and asks every county layer for what intersects it (`nearGet`, a GET query with `distance` in miles for a point), and checks imported layers locally (`nearLocal`); `drawNear()` lists the results by group and draws them in pane `oisInfraNear` (z 440). `state.infra.open` is the group whose layers are showing. `refreshMarkers` shows every current card on this page while `state.infra.acts` is on, and `pinCard` offers Show in Activity off the Activity page.

Zone pins and names are drawn at `zoneCenter(f)`, a point inside the largest piece of the outline; the record's own point is unchanged.

## LPCAlert page

`state.alert` holds `{mode, text: {lpc, wea90, wea360}, fid, at, place}`: the words, and the issue or spot the facts are about. `keepAlert` copies the words to sessionStorage (never during the tutorial), so a reload does not lose them. `streetsAround` asks the county Road Layer for centerlines within 250 m of a zone or 400 m of a spot (read only; only the shape is sent), and `sortStreets` is a pure function that sorts them into inside, each side, or nearest. Results are kept in memory for each place. `insertWords` works out the spaces, and `putInAlert` uses the browser's own insert so Undo works. The page uses the same map card as Activity; on it, pressing a pin or an empty spot calls `aboutAlert` or `aboutSpot`. `areaJSON` makes the map area file (GeoJSON, longitude first) for Map Regions in Regroup. `alertEntry` adds the one log entry. The page makes no request to Regroup or IPAWS.

## Road stretches

Mark road, Point calls `markPoint` (a Road closure issue, no line). Mark road, Stretch calls `markRoad`: one change that adds a Road closure issue owned by Road & Bridge (its pin at `midway` along the line), its first entry, and its line. `db.stretches` holds `{id, featureId|null, road, status, line: [[lat, lon]], meters, approx?, dept, created, createdBy, removedAt?, removedBy?, movedFrom?}`. Records without it stay valid. Removing sets `removedAt`, so Dates can still show past lines. Roads come from the county Road Layer (Operational_Layers/Transportation_and_Engineering, layer 5). Pieces within 40 m are joined and a single break under 250 m is bridged. Highways 550, 160, and 172 and CR 213 have longer breaks, usually where the road changes its name; the tool then asks for two stretches.

`groupIssue` moves one road issue's entries and lines to another. Each entry gets a `linkHistory` step and each line a `movedFrom` step; nothing else on them changes. The emptied issue stays in `features` as `active: false, grouped: {into, at}` and is left out of cards, the ICS forms, and the issue CSV files. An Issues grouped entry names it and its last status. `feedModel` puts both back for an end date before `grouped.at`.

## Deleted records

`deleteRecord(m, key, aid, note, back)` adds a step `{action: Deleted|Restored, at, by, byId, dept, note, with}` to `deleteHistory` on the issue and each entry on its card, or on one entry and its replies. `with` is the card or entry it was deleted with, so restoring a card does not bring back an entry deleted earlier on its own. On an issue, the step also keeps `active`, which is set to false while deleted. `isGone` reads the last step; the `can…` functions, `isOpenTask`, and `crewPending` are false for a deleted record. `cards` sets `deleted` on a deleted card and `gone` for deleted entries on a card that is not. `beforeDelete` undoes later steps when Dates looks back. No text, author, time, or ID changes, so importing the same submission again does not bring one back.

## Tutorial

`startTour` sets `db` to `practiceRecords()` (marked `practice: true`) and keeps the real records, workspace, page, drafts, and map choices in `tour.keep`. While `tour` is set, `save` only replaces `db` in memory and `syncTabs` does nothing; `save` refuses any record set whose mark does not match, in either direction. `endTour` restores what was kept and then reads storage again, so changes made in another tab are not missed.

Steps are one list, `tourSteps`: `role` (workspace), `keep` (carry on from the step before), `before` (set the scene), `at` (where to look), `ok` (done), and `after` (the result to show). One set of practice records runs through it all; it starts over on going back, or when a step was already done by exploring. `tourTick` checks progress every 0.25 seconds.

`at` and `after` return `aim(lit, to, say, tags)`: the areas left lit, the one thing to press, its words (`sayFor` reads them off the button when left out), and extra numbered labels. `drawSpot` draws the dimming in `#spot` and scrolls to the target once; `drawPointers` places the arrows in `#point` where they fit without covering another target. Both layers ignore presses. `#tour`, `#spot`, and `#point` sit outside `#main`, because `render` rebuilds `#main`.

## Crisis Track export

| Field | Comes from |
| --- | --- |
| latitude, longitude, addr | The issue's map point and location |
| state, cat, primaryLifeline | CO, C (roads and bridges), Transportation |
| name | The issue's title as shown |
| ownerName | La Plata County for county roads; blank otherwise |
| primaryUse | Road, Bridge, or Culvert |
| flooded | Yes when the cause is Water; blank otherwise |
| desc | First description and the latest status or situation update |
| primaryCause | Slide / debris: Earth Movement. Water: Flooding (Windblown/Precipitation). Snow / ice, Tree, Crash, Other: Other. Blank when no cause was given |
| impactNarrative | Road status, marked stretch, lanes, access, detour, reopening |

All other Crisis Track fields are left out because the records do not hold them.

`undoToast(text, before, ...more)` shows a message with Undo after a change; it restores `before` only while `db` is still the state right after the change. `finishPanel` keeps the state before its change in `state.undoFrom` for the forms that save through it. `toast` takes any number of label and action pairs.

Zone saves: `saveZed(names)` builds the plan, and without `names` calls `confirmZed(plan)`, which shows the check and asks `nextNames(count, base, incident)` for numbers. Pressing Save calls `saveZed(names)` again; `saveZone` applies the names to the main zone, split pieces (`extra`), and trimmed or carved-from zones (`trims[].zone`). The Activity Evac zone form uses `m.sure` for its check; Redraw zone outline (`startZone(f)`) ends in a form with the next number. `flagAlert(fid)` posts the alert-sent OEM log entry; `alertSentAt(f)` finds the latest one.
