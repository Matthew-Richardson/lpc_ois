# Terminology and action groups

Plain language with standard incident-management terms. Name what a button does, not how it feels. These are display names only: saved records keep their original words (for example `On it`, `Done`, `911 / Dispatch`), and the app translates them on screen.

**Test incident** switches datasets. **Current · Fall flood** is the original sample. **Wildfire**, **Flood · August**, **Plane crash / MCI** and **Watertower Fire** are fictional exercises. Dates still filters within the selected dataset.

**Tutorial** opens the walkthrough; **Exit tutorial** closes it and **Start over** returns to the first step. The made-up copy used in it is called **practice records**. A step reads **Try it**, then **Done**. Button names in the steps and on the arrows must match the buttons exactly.

**Search activity** matches callback numbers with or without punctuation. Searching for hay also finds feed and vice versa. Selecting a count clears a previous search and department-only filter, keeping Dates. Type after selecting the count to narrow those results. **Show all activity** clears search and filters together.

## Activity window by department

Submit works with a description alone. Every tab has a one-line purpose under it.

| Department | Opens on | Other tabs |
| --- | --- | --- |
| OEM | OEM log entry | Situation update; under Issue: Road or other issue, Shelter / facility, POD |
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
| Update (issues you manage) | Change status or add update; Change services here (shelters and facilities) or Change supplies here (PODs); Edit details | OEM on any issue; Road & Bridge on its own |
| Requests | Accept, Complete, Report progress or result, Answer, Acknowledge, Reassign | The assigned department; OEM can complete or reassign any |
| Requests | Cancel request, Reopen request | The department that asked, the assigned department, or OEM |
| Requests | Request assistance | Every department |
| Track as issue | Create issue, Link to existing issue, Unlink a report | OEM; Road & Bridge for road matters |
| Map location | Show on map | Everyone |
| Map location | Add location, Move pin, Edit location (inside the Location box: **No pin**, which leaves a general location, as does the × beside the pin on the map, and **Remove pin and location**) | OEM, the managing department, or the department that logged the message |
| View record | Summary, Activity history | Everyone |

## Names for entries and changes

Initial entry; Situation update; Status changed (old → new); Services changed or Supplies changed (Now offered, No longer offered); Details edited; Location changed; Assistance request, Information request, Message; Request accepted, completed, reassigned, reopened, cancelled; Question answered; Reply; Report linked.

DECC is the dispatch center. Saved records keep `911 / Dispatch`.

Counts: Road closures and hazards, Evacuation zones, Shelters and supplies, Calls and incidents, Open requests, Field reports to review. Saved on this device. Not sent yet: a form report kept on the device until there is signal. Waiting for signal: the same, in the box at the top of the form. Received (time): when a late report arrived. Not on map: an active issue with no map point. Export: FEMA ICS forms, CSV files, and Print summary (the handoff sheet). Show (department) log only: the department's own entries. At risk in this zone: addresses, parcels, and building value (county field IMPACT). Supplies: an OEM tag for Water, Sandbags, Medical, Food, or Other. Choose from N issues at (place): more than one open issue is under that place name. Shelter and facility statuses: Open (taking people or in service), Full (no space left), Standby (ready or being set up, not open), Closed. Titles: what it is, its name, then where. Facility status shows as Shelter or Facility, a restricted road closure as Road restriction, Road report as Road condition, and Other operational issue as Issue. Address Book: the shared contact list; its groups are suggestions.

Place type, on a shelter or facility: Shelter, Check-in location. Supplies, on a POD only: Sandbags, Water, Food, Medical, Other. Services: the same line on older places that list both. The status label says whether they are available now. Open, shelter full: the shelter is full and other services continue. Add to (place): keep a message on that place's card. Likely match, Other open issues: the two parts of the link list.

Zone outline: the area on the map for an evacuation record. Addresses and parcels in this zone: county GIS counts. Measure: Distance, Area, Radius.

## Request status

Assigned to (department) → In progress → Completed. Once accepted: **In progress: Ben R. (OEM)** (or **you**); when done: **Completed by Recy R. (Road & Bridge)**. An account is always written First L. (Department), such as Matthew R. (OEM).

For resource requests, **Report progress or result** offers **Send update and keep open** for partial delivery and **Submit and complete request** for a final result. **Complete** still closes in one press. “No result included with completion” means the operator closed the request without attaching an outcome. Completion alone does not establish delivery.

Each option also shows one plain sentence, kept in `explain` in index.html.

## Incident and dates

**Issue** and **Activity** are the two starting buttons in every workspace. **Issue**: something followed until it is over. **Activity**: something reported, logged, or asked for. **Road or other issue** is the issue form for departments other than Road & Bridge (**Road condition report**).

**Add photos** (on a road issue, and in its form), **Choose photos or video**, **Already in the records**. On the crew form: steps **Photos**, **Info**, **Send**; **Save backup to this device**, **Save backup again**, **Reports on this device** (**Waiting**, **Sent**), **Start over**.

**Dashboard**: the read-only TV view for the EOC (screen button beside Dark mode). **Full screen**, **Exit dashboard**.

**Incident** page (button beside Tutorial): **Start an incident**, **Hazard type**, **Activation level** (**Monitor**, **Partial activation**, **Full activation**), **Close incident**, **Active incidents**, **Closed**, **Show its activity**. Incident start, Activation change, Incident end (OEM log entry types, made only on the Incident page). DECC's **Incident report** is a different thing: a call or incident it handled. **Open and last 24 hours** (open items plus anything from the last 24 hours; not tied to an incident). Dates, From, To. Show all activity. **As of** identifies the end time of a historical view. **View record** keeps earlier details available. Clear Dates to act on a record that has since changed.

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

From a message: **New evacuation zone from a message**, with **Linked to:** and the message.

Map search labels: **Address**, **Owner**, **Parcel number**, **Account number**. Map backgrounds: **Aerial**, **Street**, **Topo**. In **Layers**: This map, Live from La Plata County, and County map layers (the county map's own groups). Map popups: **Open in LPC GIS** (the county map, in a new tab). Map press on an empty spot opens the tool strip there: **At this spot** (with a close × named Close the tools at this spot), **Issue here** and **Activity here**, then the workspace's group names. Messages after a change offer **Undo**; when it works it says **Undone.**

On the Zone page: Draw polygon, Point + radius, Start from a county zone, Split with line, Carve new zone, Erase area, Merge zones, Remove overlap, Save zone.

On the LPCAlert page: LPCAlerts, IPAWS; LPCAlerts message, 90 characters, 360 characters; Helpful information; Download map area; Log as sent; Clear. The action on a card is **Write public alert**. LPCAlerts is the county's alert system, and Regroup is the company that runs it. IPAWS is the federal system that reaches every phone in an area.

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

**Mark road** posts a road issue from the map, Closed or Restricted. **Stretch** draws a line along the road (red, or yellow and brown). **Point** marks one spot. **Evac zone** draws an evacuation zone with an **Incident**, **Zone**, **Status**, and **Public map** (Public or Not public; the county calls this Active). **Not active**: only on older zones, kept off the map until **Make active**. **Draw zone outline** and **Redraw zone outline** are in a zone's Map location group; the history calls it **Zone outline drawn**. **Latest activity**: everything below Action required. **Group with another road issue** puts two issues about the same problem on one card; the history calls it **Issues grouped**. In a card: Mark road stretch, Redraw road stretch, Remove road stretch. **Approve without a location** skips the map press when a field report has no map point.

**Delete** takes a record off the map and the list and keeps it under **Deleted**; **Restore** puts it back. **Delete entry** and **Restore entry** do the same for one entry in Activity history. Never call this remove or erase.

**Crisis Track (road issues)** is the Road & Bridge damage export. **Link to (issue)** ties an older marked stretch, saved without an issue, to a road issue; **Create road issue** makes one for it.

**Evacuation pins**: GO (Evacuate now), SET (Pre-evacuation), SHELTER (Shelter in place), ACCESS (Access impact area), PLAN (Planning), CLEAR (Evacuation lifted). **Zone name** is the county's own, such as JUN-1.

**Selected on the map** heads the record picked on the map. **Back to list** puts it away.

**Public: off / Public: on** is the button on a card that takes an issue off or puts it on the **public map**. **Public view** shows only those. **Public** is the tag on a card, and **On public map** is the count. Do not use Publish, Live, or Approve for this: nothing leaves this tool. **Select** is the map pointer with no tool chosen. Map tool groups: **Zones and roads**, **Sites**, **Log**, **Roads**, **Calls**, **Incidents**, **Messages**, **Reports**, **Requests**, **Measure**. **POD** is a point of distribution, where people pick up supplies; the Legend spells it out. **Check-in location** is where people or crews register.

After a zone's status changes: **Was the LPCAlert sent for GO?** with **Yes, alert sent**, **Not yet, write the alert**, and **No alert needed**; the card tag says **Alert sent** with the time, **No alert needed**, or **No alert sent for GO**. Finishing a zone request: **Was the LPCAlert sent?** with **Yes, alert sent**, **Not yet, write the alert**, and **No alert needed, complete**. Zone checks: **Check before saving**, **Check before posting**, **Back**. A zone with a new outline or a new piece: "A changed or new zone gets a new number." Zones are drawn only on the Zone page; on a message, **Create evacuation zone**, and in Track as issue, **Draw it on the Zone page**. **Mark alert sent** (card Update group and Zone page); the entry reads "Emergency alert sent to this zone." and shows as **Alert sent**; cards and zone rows say **Alert sent** *time*, or **No alert sent**.

**Critical** is the tab with the county's critical infrastructure. Groups: Emergency services, Electric (LPEA, Tri-State), Natural gas, Water and sewer, Communications, Schools, sites, and transport, Imported layers. A group row says **On**, **Off**, or *n* **of** *n*; **Layers** opens its layers. **Near** *name* lists what is **Inside the zone outline** or **Within ¼ mile / ½ mile / 1 mile**, with **Closest:** names. Buttons: **Show activity**, **Import a layer** (OEM), **Show in Activity** in a map popup. A layer that needs a closer map says **zoom in**.
