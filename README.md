# LPC OEM OIS — Operational Information System

A browser-local prototype for La Plata County, loaded with a sample of the October and November 2026 flooding. It is an internal, command-style tool for sharing information during an incident. Only a description is ever needed to post. **Simplicity is the primary product goal.**

Use **Test incident** below the header to switch between the current fall flood and four [fictional drills](docs/EXERCISES.md). Each saves separately in this browser. Switching reloads the page and keeps your workspace. Submit any draft you want to keep first.

**New here?** Press **Tutorial** in the header. It walks through every main feature on practice records, so nothing is saved, and shows what each workspace can do.

## Workspaces

Choose a workspace at the top right, or bookmark its address.

| Workspace | Address | What it does |
| --- | --- | --- |
| OEM (admin) | `#oem` | Keeps the OEM log, creates and assigns issues, edits everything |
| Call Center | `#call-center` | Logs calls and flags the ones that need help |
| DECC | `#decc` (old `#911` links still work) | Logs incidents, asks questions |
| Radio Room | `#radio-room` | Logs radio messages, for everyone or a named person |
| Road & Bridge | `#road-bridge` | Files road reports, approves crew reports |
| Fire | `#fire` | Files field reports, asks questions |
| Search and Rescue | `#search-rescue` | Files mission reports, asks questions |
| Viewer | `#viewer` | Sees everything, changes nothing except adding to the Address Book |

Each department tells everyone else what it is doing. One screen has a New activity button, one shared feed, and the map.

- **Incident start and end**: an OEM log entry. OEM opens New activity, presses **Type**, and picks Incident start or Incident end. It posts as significant with a date and time, which can be set earlier. Nothing else changes for anyone.
- **Address Book**: a tab at the top. Anyone can add a contact; the department that added it, or OEM, can edit or remove it. OEM can import a CSV (column names such as Name, Organization, Position, Phone, Email, Notes, in any order; Outlook and Google lists work). Anyone can export.
- **Delete** (OEM): View record, Delete takes a record off the map and the list for everyone. It is kept with who, when, and why, and **Deleted**, beside the counts, restores it.
- **Export**: beside Dates. Opens ICS 201, 205A, 209, and 214 filled in from the records, downloads CSV files (activity, issues and zones, requests, Address Book), or prints a one-page summary. ICS 213 and 213RR are under an entry's **View record**. Blank boxes are shaded and can be typed in before printing.
- **Values at risk**: each evacuation zone shows county addresses, parcels, and the assessor's building value. Mobile homes are mostly missing from that value, and the app says so.
- **Dates**: beside the counts. Pick From and To, or press a logged incident to fill them in, and the feed, counts, and map show only records with activity in that range. A To time shows the recorded status at that time. For records changed since then, clear Dates before editing. Press **Dates** again, or **Clear dates**, to turn it off. Reports and files are under **Export**; its **Print summary** makes a handoff sheet: current evacuations, open requests, roads, and issues, then the significant entries and status changes in those dates. Caller names and numbers are left out.
- **Search** matches phone numbers with or without punctuation and finds animal feed by either hay or feed. Choosing a count clears the prior search and department filter. Type after choosing a count to search within it.
- **Map** opens on what is active. Pins that would overlap share one, led by the most serious record. The number counts active records, an amber ring means a field report to review, a purple dot an open request, and a red dot something urgent. Rest the mouse on a pin, or press it, for the list, or **Zoom in here**. Routine log entries stay behind **Show log entries**.
- **New activity**: the one button everyone starts with. It opens set to what your department logs most. Type and press **Submit**. Tabs switch to a situation update or another kind of entry; Type, Location, Request assistance, Details, and Urgent are optional. **Undo** takes an entry back if nothing else has changed since.
- **Suggestions**: as you type, a button may offer to ask the right department or add the report to an issue that is already open. Ignore it if it is wrong.
- **Your log**: the button at the end of the counts (for example Show Call log only) shows only what your department logged or handles.
- **Request assistance**: optional, one press. For calls, choosing the call type suggests a department; change or clear it. The entry shows "Assigned to Road & Bridge" and goes under **Action required** for them, and stays on top when they search or press a count it matches. They press **Accept**, then **Complete**, and everyone sees each step. For a resource request, **Report progress or result** lets the recipient post a partial delivery and keep it open. Completing without a result records that distinction.
- **Urgent**: on every update, request, and change form. It marks that entry red until a newer routine update.
- **Dark mode**: the button at the top right. It starts with the device's setting and is remembered in that browser.
- **Activity**: newest first. Each card shows its **Initial entry**, then a marked block with the latest change and exactly what it was. New and changed cards appear on their own and flash once. Everything about the same issue stays on one card.
- **Link to an issue**: OEM (and Road & Bridge for road matters) can turn a message into an issue, or add it to one already open, right on its card. When a message mentions something like an evacuation, the button says Create evacuation zone.
- **One card per place**: a shelter or facility lists everything offered there, such as Shelter, Check-in, Sandbags, and Water. Press the card, **Update**, then **Change services here**. Rule of thumb: *offered here, add it to the place; wrong here, make an issue.* The map shows one pin with a number for everything at that spot.
- **Big picture**: the counts across the top. Press one to show only those in the feed and on the map. Crew reports waiting for review are found here.
- **Evacuation zones**: each pin has an outline colored by its status, with the number of county address points and parcels inside. A solid outline is the county's own live zone; a dashed one is an example for practice. GIS manages the real boundaries. Turn outlines off under **Layers**.
- **Measure**: on the map. Distance, Area, or Radius; Area and Radius can also count addresses and parcels. **Done** or Esc clears it.
- **Search**: any words in any order. "County Road 250" and "CR 250" find the same things.
- **On a phone**: the **Map** button at the top goes to the map and back.
- **Location**: optional everywhere. An issue without a map point says **Not on map**. Type an address, road, crossing, or place and choose a match, pick a point, or use the device's location. Drag the pin to correct it. A whole-road match only marks the road, so drag the pin to the spot.
- **Map**: press an empty spot to start an activity there, or a marker to act on it. Squares are issues and circles are messages. The symbols match the cards and counts, and the Legend button names the ones showing.

### Card menus

A card shows only its next step. Press the card for **Actions**, press a group to see its options, and go as deep as you need. **Esc** goes back one step; arrow keys move around.

| Group | Options |
| --- | --- |
| Review report | Crew reports only: approve, reject, or approve with changes |
| Update | Situation update; for issues you manage, change status and edit details |
| Requests | Accept, complete, answer, reassign, request assistance, cancel, reopen |
| Track as issue | Create issue, link to existing issue, unlink a report |
| Map location | Show on map, add location, move pin, edit location |
| View record | Summary, activity history |

Each option has a small picture and one sentence saying what it does. Names and who sees what are in [Terminology](docs/TERMINOLOGY.md). You only see options you can use.

Road & Bridge crews have no workspace here. They send reports through a form.

## Test forms

The yellow band opens two send-only forms in a new tab:

- **IMT message** (`?form=message`): for Incident Management Team members. It needs a name and a message, goes to OEM, and shows the sender's name.
- **Road crew report** (`?form=crew`): what it is, a location, and photos or video from the form's own camera. The camera waits for the device's location, so everything it takes is geotagged. It waits for Road & Bridge to approve or reject.

Both forms work without a signal after being opened once with one. Reports are saved on the device and sent when signal returns and the form is open. See [field process](docs/FIELD_REPORTS.md).

Both save in this browser only, so the links cannot be used from another device yet. That needs hosting over HTTPS, shared storage, and access control. Photos and video stay in the browser that sent them.

## Preview locally

Requires Python 3.9+ and a modern browser. No package installation, build step, API key, or account is required.

```sh
cd /Users/richardsonmd/Documents/GitHub/lpc_ois
python3 scripts/preview.py
```

Open **http://127.0.0.1:8000**. Keep the terminal running; stop with **Ctrl+C**. After editing `index.html`, refresh the browser. The server disables caching and listens only on this computer. It serves only the application, not repository files.

If port 8000 is occupied, stop the other preview or use `python3 scripts/preview.py --port 8001`. Do not stop an unfamiliar process. Changing the port, using `localhost` instead of `127.0.0.1`, or switching browsers creates a separate storage origin, so saved records will appear different. Return to the original URL/browser to see the original records.

Use a private browser window for disposable exercises; do not clear normal browser storage to test. Existing records opened through `file://` are not automatically transferred to the HTTP preview. The map library and basemap require internet access. Address lookup uses Esri's public geocoding service: typed locations, picked points, and device locations used in a form are sent to it; the log remains usable when Leaflet fails to load.

## Working in this repository

- [AGENTS.md](AGENTS.md): persistent scope, development rules, and AI validation expectations.
- [Architecture](docs/ARCHITECTURE.md): implementation, storage, integrations, and review findings.
- [Roadmap](docs/ROADMAP.md): ordered improvements with completion criteria.
- [Scenario review](docs/SCENARIO_REVIEW.md): the 50 trigger scenarios, results, and the action groups.
- [Testing](docs/TESTING.md): manual checks and recommended automated coverage.

`index.html` contains the complete application: markup, styling, JavaScript, and sample data. There is no backend, authentication, shared database, or dependency manifest. A dependency-free Node test suite covers the application model; browser QA results are documented separately. Role selection is a demo convenience, not a security boundary. Records are stored in this browser under `lpc-ois-demo-v2`; nothing is transmitted to a county system.

Windows open in the same browser update each other live, so two workspaces can be tried side by side. Different computers do not share data. Historical approval fields and sample wording remain for compatibility; they do not enable an approval or publishing workflow. Use fictional data only. Do not push or deploy until explicitly requested.

## Validate changes

```sh
python3 scripts/check.py
```

This runs 299 automated checks with Node 18+ (no npm install); 5 are wording examples the suggestions are known to miss and are reported as skipped. See [QA results](docs/QA_RESULTS.md) for what was checked and remaining limitations. Research references and the acceptance criteria are in [Design review](docs/DESIGN_REVIEW.md).

If storage cannot be read, the application blocks saving and displays a warning. Copy unsaved drafts before reloading; do not clear existing storage as a recovery step. This remains a single-browser exercise prototype, not a shared operational database.

## Sample data

The flood sample shows conditions as of about 8 PM on November 3, 2026. Road closures, evacuations, shelters, and log entries come from La Plata County flooding updates, The Durango Herald, KSUT / CPR News, and The Colorado Sun; each record names its source. Everything marked EXERCISE (calls, radio traffic, requests, crew reports, people) is made up.

- It is not current information and not an official record.
- Map points come from an address lookup. Closures described only by road or mile marker are approximate.
- Times are when the source reported something, not always when it happened. Fire's November 1 entry uses noon because its source says only "that morning".
- Pine Winds and Meadowbrook mobile home parks have no map point because no reliable match was found. North Park, also listed in the November 3 update, is left out for the same reason.
- Existing browser data is kept; the sample is added to it once.

## Map services

Street: OpenStreetMap. Topo and satellite: USGS The National Map (satellite has no road labels). Radar: live National Weather Service mosaic from NOAA, refreshed every 5 minutes while on. Radar always shows the present, not the weather during a past incident.

**Layers** on the map adds public La Plata County data, read only and off until chosen:

| Layer | Source |
| --- | --- |
| Evacuation zones; road closures and lane restrictions | The live services behind ReadyLaPlata, refreshed every 5 minutes while on |
| County roads and mile markers, address numbers, FEMA flood zones, fire stations and schools, fire districts, hydrants and water docks, snow removal routes, tribal lands, 2025 air photos | `gis.lpcgov.org` map services |

Live layers show the county's current data beside sample records from November 2026, so the two will differ. Planning zones marked live by the county appear here in gray; they are not evacuation orders. Evacuation and road colors match ReadyLaPlata, where green means GO.
