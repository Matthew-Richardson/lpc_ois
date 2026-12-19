# Watertower Fire | Exercise incident briefing and after-action report

**EXERCISE ONLY · Grassy Mountain near Bayfield, Colorado · May 6–8, 2026 · Local time**

[Open the incident in OIS](../index.html?test=watertower#oem) or [use the offline copy](../exercises/watertower.html). In the main app, choose **Watertower Fire** under **Test incident**. The offline copy resets on reload and has no live map.

This is a fictional county-scale wildfire. The fire, damage, weather, requests, callers, decisions, practice boundaries and assignments are invented. The exercise assumes a need for state and potential federal assistance. No actual fire, disaster declaration, FEMA award, county endorsement or evacuation instruction is implied.

## Replay after the fixes

The agents reran the **385-entry** exercise in disposable Chrome profiles. The following findings supersede the original observations below.

| Scenario | Result |
| --- | --- |
| OEM reviews May 6 at 23:59 | Three zones appeared. North and Lake were GO and East was SET. Lake history excluded the later change. Clearing Dates restored North GO and Lake Access. Automated checks also covered ICS 201, ICS 209 and issue CSV. |
| Radio Room accepts and closes within a minute | OEM and Radio Room both saw Request completed. A quick completion explicitly said no result was included. |
| Half the feed arrives, then the rest | Report progress or result kept the partial delivery in progress. Sending the final result completed it and displayed the reply. |
| Call Center searches for a return notice, then selects evacuation zones | Both active zones appeared. A subsequent Simpatico search found one. |
| Caller gives an unformatted number | Both versions of the callback number found the original horse transport call and the owner's follow-up. |
| Operator searches for hay or feed | Either word found the outstanding animal feed request. |
| Road and report markers crowd together | Five pins at zoom 10 expanded to ten at zoom 16. No overlapping marker rectangles at zooms 10, 12, 14 or 16. The seven-entry list and a stress test with 45 additional temporary reports both scrolled to the last record. The 52-entry popup fit inside a 298 × 340 map and the last record opened. |

**Remaining limits.** A quick close is an operator action, not proof that a delivery arrived. Operators can report a result without adding mandatory fields. Later training responses carry the computer's current time. Expand Dates for an export that includes them. Earlier records can only be reconstructed from the changes saved at the time. Testing used local Leaflet and blocked external requests. We did not test live GIS, physical phones or simultaneous dispatch on separate devices.

## Briefing for the incoming shift

At **18:00 on May 8**, the simulated fire covers **5,420 acres with 46% containment**. The north flank remains active. Inspectors report 18 dwellings destroyed and 31 damaged in the blocks reached. The northern survey is incomplete. These are scripted observations. Neither a community housing count nor parcel values were used to calculate losses.

| Area | Position at handoff | What still needs attention |
| --- | --- | --- |
| Upper Forest Lakes | WT North remains GO | Confirm the next inspection window with Road & Bridge. An upper Pine Ridge crew has reported another leaning tree. |
| Lake Simpatico | WT Lake changed from GO to Access at 11:00 on May 8 | Keep limited access distinct from a general return. Lake View still has restrictions. |
| Eastern Forest Lakes | WT East SET lifted at 14:10 | A caller saying only “Forest Lakes” may be referring to a different sector. |
| Road network | Pine Ridge closed to public traffic. CR 501, Lake View and Hillside restricted. | Validate the bent CR 501 sign report. Hillside still lacks heavy vehicle clearance. |
| Bayfield High School | 64 overnight guests expected | Retain accessible transport, meals and registration. Do not count daily check-ins as overnight occupants. |
| County Fairgrounds | 17 horses, 9 small livestock and 23 companion animals in overnight care | Radio Room has an unaccepted request to confirm one load of feed. Delivery remains unverified. |

The May 8 end entry closes the 58-hour exercise window. Fire suppression, sheltering and access controls continue in the scenario.

## How the incident developed

**May 6 · Initial attack and evacuation · 179 activities.** A smoke column developed above Forest Lakes. The simulated EOC activated at 08:12. WT North went to GO at 09:15 and WT Lake at 11:00. WT East moved to SET at 11:25. Conflicting calls described CR 501 as fully closed. Road & Bridge confirmed restrictions applied to sections of the corridor. Bayfield High School reached sleeping capacity at 16:30 while registration and meals continued. Evening mapping placed the fire at 1,860 acres with no containment credited.

**May 7 · Extended response · 111 activities.** The exercise local declaration went to the state liaison. OEM requested separate cost records for personnel, equipment and mutual aid. Teams compared missing-person and reception records, checked households and reconciled animal tags. A northeast run brought the simulated footprint to 4,620 acres and containment to 18%. A broad return rumor conflicted with both GO areas.

**May 8 · Limited return and recovery · 95 activities.** The night line held above the subdivisions. A preliminary damage worksheet went to the exercise state liaison. The lake and east decisions diverged from the north. Both ground search teams and their liaison were accounted for by 17:10. Overnight sheltering, animal care and road inspections transferred to the relief shift.

## What the departments recorded

| Workspace | May 6 | May 7 | May 8 | Total |
| --- | ---: | ---: | ---: | ---: |
| OEM | 42 | 21 | 22 | 85 |
| Road & Bridge, including crew submissions | 43 | 19 | 10 | 72 |
| Call Center | 30 | 22 | 18 | 70 |
| Search and Rescue | 18 | 14 | 14 | 46 |
| Radio Room | 15 | 15 | 13 | 43 |
| Fire | 16 | 13 | 13 | 42 |
| DECC | 15 | 7 | 5 | 27 |
| **All departments** | **179** | **111** | **95** | **385** |

The totals count saved activity entries, including replies. They exclude request history steps. There are 15 issues, 68 calls, 23 DECC incidents, 34 mission reports and 18 crew observations. Of 57 cross-department requests, 55 have a reply and completion, one is accepted and one is awaiting acceptance. Of 18 crew observations, 16 have a verification linked to a road issue and two await validation.

## What we experienced using the site

Four agents developed the scenarios and exercised the same incident in separate disposable Chrome profiles. The log was generated as a fixture. We tested selected handoffs through the interface, not 385 manual submissions or simultaneous live dispatch. Changes made during testing were isolated from the starting records.

**The strongest workflow was field verification.** Road & Bridge opened the bent-sign report, chose Validate report and selected the suggested CR 501 issue. The association was correct and the pending count fell from two to one. The same operator answered OEM's inspection request with a proposed 19:00 inspection while explicitly retaining controls. Neither test action is pre-applied to the saved exercise.

**The most useful search was a livestock callback.** At 10:08 on May 6 a flat tire stranded a trailer with two horses. OEM located a replacement by 10:33. The reply explicitly left loading pending. At 12:16 the owner confirmed both horses unloaded. We corrected the callback identity in the fixture and verified that searching 970-555-0109 returns both cards. This distinguishes locating a hauler from completing the movement.

**SAR had several different meanings of “accounted for.”** Two walkers checked in, a missing shuttle passenger was at reception, and a supported transfer was signed over. Two horses moved to alternate boarding. Five goats reached a pen and a dog was matched with its owner. These individual outcomes cannot be added to the final shelter census without double counting.

### Original observations before the fixes

| Priority | Reproduced behavior | Recommended change |
| --- | --- | --- |
| 1 | A May 6 end date still displayed the May 8 Lake Access change. Selecting dates matches cards and shows their latest state. | Clearly label later updates when reviewing an earlier period. Use the dated activity log for historical decisions. |
| 2 | Radio Room accepted and completed the feed request in one minute. Both sender and receiver saw Completed beside Request accepted. No delivery result was required. | Preserve step order within a minute. Keep an optional reply visible so delivery evidence is easy to add. |
| 3 | A search for “return notice” remained active when selecting Evacuation zones. The feed showed no matches. Clearing search exposed both active zones. | Make active search and the clear action prominent alongside the counts. |
| 4 | “Hay” found donor posts but missed “feed.” The callback number without punctuation failed to match. | Normalize phone punctuation. Review vocabulary using the existing wording tests before expanding suggestions. |
| 5 | New replies used the actual computer date and fell outside May 6–8 exports. | Make the export period conspicuous during tabletop work. Use an expanded date range to include responses added later. |

### Verification and limits

Chrome rendered the incident from the top switch, checked active zones and requests, and opened ICS 201, 209, 214 and 205A. Both 201 and 209 showed the overnight feed requirement. Viewer had no posting button. Activity, issue and request CSV content excluded the exercise caller names and phone numbers. ICS 205A lists separate Address Book contacts. Live layers, GIS totals, physical printing, cross-device synchronization and actual emergency communications were outside the test. The practice pins and outlines are approximate. Use no exercise boundary for navigation or public warnings.

## Geographic and planning references

- The [Colorado State Forest Service Grassy Mountain project](https://csfs.colostate.edu/2025/06/05/forest-health-project-to-protect-largest-neighborhood-in-southwest-colorado/) describes the fuels and roughly 1,200 nearby homes. This is geographic context only.
- [Upper Pine River Fire Protection District’s District 5 evacuation plan](https://www.upperpinefpd.org/wp-content/uploads/2024/02/Wildland-Evacuation-Plan-District-5-1.pdf#page=15) identifies Bayfield High School and La Plata County Fairgrounds as assembly locations. Their particular exercise functions are fictional.
- [Forest Lakes CWPP maps](https://static.colostate.edu/client-files/csfs/pdfs/Forest_Lakes_CWPP_2011_FINAL.pdf#page=39), [USGS Ludwig Mountain](https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/USTopo/PDF/CO/CO_Ludwig_Mountain_20130822_TM_geo.pdf) and [Town of Bayfield transportation material](https://www.bayfieldgov.org/media/6451#page=41) informed location names and road context.
- [ReadyLaPlata](https://gis.lpcgov.org/readylpc/) supplies the county status vocabulary. WT North, WT Lake and WT East are exercise labels.
- [FEMA Region 8 on wildfire assistance and major declarations](https://www.fema.gov/sites/default/files/documents/fema_r8-rpg-fmag-major-declaration.pdf) informed the distinction between requesting support during suppression and assessing damage for recovery.
