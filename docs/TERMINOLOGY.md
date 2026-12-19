# Terminology and action groups

Plain language with standard incident-management terms. Name what a button does, not how it feels. These are display names only: saved records keep their original words (for example `On it`, `Done`, `911 / Dispatch`), and the app translates them on screen.

**Test incident** switches datasets. **Current · Fall flood** is the original sample. **Wildfire**, **Flood · August**, **Plane crash / MCI** and **Watertower Fire** are fictional exercises. Dates still filters within the selected dataset.

**Tutorial** opens the walkthrough; **Exit tutorial** closes it and **Start over** returns to the first step. The made-up copy used in it is called **practice records**. A step reads **Try it**, then **Done**. Button names in the steps and on the arrows must match the buttons exactly.

**Search activity** matches callback numbers with or without punctuation. Searching for hay also finds feed and vice versa. Selecting a count clears a previous search and department-only filter, keeping Dates. Type after selecting the count to narrow those results. **Show all activity** clears search and filters together.

## Activity window by department

Submit works with a description alone. Every tab has a one-line purpose under it.

| Department | Opens on | Other tabs |
| --- | --- | --- |
| OEM | OEM log entry | Situation update, Evacuation zone, Shelter / facility, Other issue |
| Call Center | Call record | Situation update |
| DECC | Incident report | Situation update, Route status, Resource request |
| Radio Room | Radio message | Situation update, Resource request, Radio system outage |
| Road & Bridge | Road condition report | Situation update, Resource request |
| Fire | Field report (conditions, actions, needs) | Situation update, Resource request, Evacuation recommendation, Route status |
| Search and Rescue | Mission report | Situation update, Resource request, Route status |
| Viewer | None | None |

## Card action groups

Always in this order. People see only what they may use. A group with one option shows that option's name instead of the group's.

| Group | Options | Who |
| --- | --- | --- |
| Review report | Approve; Approve with changes; Approve as an update to an open issue; Reject | OEM and Road & Bridge, on crew reports awaiting review |
| Update | Situation update | Every department |
| Update (issues you manage) | Change status or add update; Change services here (shelters and facilities); Edit details | OEM on any issue; Road & Bridge on its own |
| Requests | Accept, Complete, Report progress or result, Answer, Acknowledge, Reassign | The assigned department; OEM can complete or reassign any |
| Requests | Cancel request, Reopen request | The department that asked, the assigned department, or OEM |
| Requests | Request assistance | Every department |
| Track as issue | Create issue, Link to existing issue, Unlink a report | OEM; Road & Bridge for road matters |
| Map location | Show on map | Everyone |
| Map location | Add location, Move pin, Edit location | OEM, the managing department, or the department that logged the message |
| View record | Summary, Activity history | Everyone |

## Names for entries and changes

Initial entry; Situation update; Status changed (old → new); Services changed (Now offered, No longer offered); Details edited; Location changed; Assistance request, Information request, Message; Request accepted, completed, reassigned, reopened, cancelled; Question answered; Reply; Report linked.

DECC is the dispatch center. Saved records keep `911 / Dispatch`.

Counts: Road closures and hazards, Evacuation zones, Shelters and supplies, Calls and incidents, Open requests, Field reports to review. Saved, not sent yet: a form report kept on the device until there is signal. Received (time): when a late report arrived. Not on map: an active issue with no map point. Export: FEMA ICS forms, CSV files, and Print summary (the handoff sheet). Show (department) log only: the department's own entries. At risk in this zone: addresses, parcels, and building value (county field IMPACT). Supplies: an OEM tag for Water, Sandbags, Medical, Food, or Other. Choose from N issues at (place): more than one open issue is under that place name. Shelter and facility statuses: Open (taking people or in service), Full (no space left), Standby (ready or being set up, not open), Closed. Titles: what it is, its name, then where. Facility status shows as Shelter or Facility, a restricted road closure as Road restriction, Road report as Road condition, and Other operational issue as Issue. Address Book: the shared contact list; its groups are suggestions.

Services, on a shelter or facility: Shelter, Check-in, Sandbags, Water, Food, Medical, Other. The status label says whether they are available now. Open, shelter full: the shelter is full and other services continue. Add to (place): keep a message on that place's card. Likely match, Other open issues: the two parts of the link list.

Zone outline: the area on the map for an evacuation record. Addresses and parcels in this zone: county GIS counts. Measure: Distance, Area, Radius.

## Request status

Assigned to (department) → In progress → Completed. Messages that only need to be read show Message for (department) → Acknowledged.

For resource requests, **Report progress or result** offers **Send update and keep open** for partial delivery and **Submit and complete request** for a final result. **Complete** still closes in one press. “No result included with completion” means the operator closed the request without attaching an outcome. Completion alone does not establish delivery.

Each option also shows one plain sentence, kept in `explain` in index.html.

## Incident and dates

Incident start, Incident end (OEM log entry types). Dates, From, To. Show all activity. **As of** identifies the end time of a historical view. **View record** keeps earlier details available. Clear Dates to act on a record that has since changed.

**Nearby records** lists places grouped at the current zoom, and **Zoom in here** separates them. Legend marks: **Number of active records here**, **Amber ring: field report to review here**, **Open request here**, **Urgent**. **Log entry** is a routine message; the number does not count it, and **Show log entries** lists it. **Fire**, **Crash**, and **Utility problem** are pictures for other issues with those words in their name. **Completed without a result** in exports means no result accompanied the completion.

## Evacuation and road status

Words and colors follow ReadyLaPlata, the county's public evacuation site.

| Shown | Color | County meaning |
| --- | --- | --- |
| Planning | Gray | No action indicated |
| SET: Pre-evacuation | Yellow | Be prepared to leave |
| GO: Evacuate now | Green | Leave now; area closed |
| Shelter in place | Light blue | Stay inside |
| Access impact area | Light purple | Road access limited |
| Closed (road) | Red | Road closure |
| Restricted, Reported, and other open road statuses | Amber | Warning or lane restriction |

GO is green here because the county uses green. Completed is also a pale green, so the word always appears with the color.

## Words to use

| Use | Not |
| --- | --- |
| Activity | What's happening |
| Action required | Needs (department) |
| Situation update | Update, Post an update |
| Request assistance, Assign to | Ask for help, Who can help? |
| Accept, Complete, Acknowledge | On it, Done, Got it |
| Approve, Reject | Valid, Not valid, Validate, Verify |
| Field report to review (on the form: Road crew report) | Unverified report |
| Caller name, Callback number | One combined caller field |
| Issue | Problem, something else |
| Lead department | Handled by |
| Location | Place, Where |
| Submit | Post |
| Access and functional needs | Extra help |

The terms are the developer's choice based on common ICS usage (for example activity log, situation update, resource request, and Fire's conditions-actions-needs report). Local staff have not reviewed them.

**IMT message** is the form for Incident Management Team members; its sender shows as IMT and their name. **CR 240 #2** is the second issue logged on that road. **Add to Address Book** saves a person named in a record. On a photo, **within 30 ft** is how exact the device's location was, and **placed on the map** means a person set it.

**Mark road** draws a **closed stretch** (red) or **restricted stretch** (yellow and brown) along one road and posts it as a road issue. **Group with another road issue** puts two issues about the same problem on one card; the history calls it **Issues grouped**. In a card: Mark road stretch, Redraw road stretch, Remove road stretch. **Approve without a location** skips the map press when a field report has no map point.

**Delete** takes a record off the map and the list and keeps it under **Deleted**; **Restore** puts it back. **Delete entry** and **Restore entry** do the same for one entry in Activity history. Never call this remove or erase.

**Crisis Track (road issues)** is the Road & Bridge damage export. **Link to (issue)** ties an older marked stretch, saved without an issue, to a road issue; **Create road issue** makes one for it.

**Evacuation pins**: GO (Evacuate now), SET (Pre-evacuation), SHELTER (Shelter in place), ACCESS (Access impact area), PLAN (Planning), CLEAR (Evacuation lifted). **Zone name** is the county's own, such as JUN-1.

**Selected on the map** heads the record picked on the map. **Back to list** puts it away.
