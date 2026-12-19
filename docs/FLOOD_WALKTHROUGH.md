# Fall flood exercise review

**The open request count reached zero while a field report still said sandbags were outstanding.** A relief operator reading the closeout forms could miss that need. The exercise tested how the site communicates a discrepancy deliberately introduced by operators.

## Scope and evidence

Four agents covered all eight workspaces. Three independently tested intake, roads and field operations. Their UI steps were then run together with OEM and Viewer against one disposable copy of the working index.html in headless Chrome. The replay switched roles sequentially within one browser. It did not test simultaneous operators, separate devices, real communications or GIS. External requests were blocked. Rendered forms and summary content were inspected, without physical printing. User records were untouched.

The existing sample supplies the opening and historical reports. Dates was used to review successive windows, not to regenerate events. Ordinary new entries followed the computer clock in the first run. For the completed replay the test browser clock was fixed at November 3, 2026, 20:05 local time to keep responses in period and stress timestamp ties. The end time and all added activity are exercise choices. They do not establish an actual incident end or actual resource deliveries.

## Replay

| Step | What the operator saw or did |
| --- | --- |
| October 22 | OEM reviewed the 15:38 opening, Vallecito monitoring, road damage and the pre-evacuation notice. Four cards appeared through midnight. |
| November 1 | Reviewed Junction Creek flooding, countywide road closure and highway impacts. Seven cards appeared cumulatively. |
| November 2 | Through 23:59 the strip showed 15 closed or restricted roads, three evacuation zones and one open request. CR 203 already displayed a November 3 update. |
| November 3 | Unfiltered baseline had 57 activities, 27 issues, 17 closed or restricted roads, four evacuation zones, four open requests or notices and four crew reports awaiting validation. |
| OEM and Call Center | OEM accepted and completed the CR 501 medication call without entering an outcome, testing what a relief operator could infer. Call Center acknowledged the Fairgrounds shelter notice. |
| Call Center and DECC | Sent a routine culvert report and an urgent ambulance access question about CR 204 to Road & Bridge. The urgent one appeared first. |
| Road & Bridge | Accepted both, replied that heavy vehicle access was unconfirmed and completed them. Answered the seeded CR 240 question. Validated the CR 204 crew report as Restricted, returned to the feed and changed it to Closed. |
| Radio Room, Fire and SAR | Fire accepted and completed the engine and 200 sandbags request. Radio Room inspected the result. Fire then reported the engine had arrived but sandbags were outstanding and asked SAR to check isolated campers. SAR accepted and completed the check. |
| OEM and Viewer | OEM used New activity → Type → Incident end. The name prefilled correctly. Dates paired the end with the October 22 opening. Inspected ICS 201, 209, 214 and summary content. Viewer had no posting control and could see the all-department ICS 214. |

The final copy held **65 activities, 28 issues, 24 active issues and three unvalidated crew reports**. All eight requests or notices had a completion or acknowledgment, including one already completed at baseline. End marks a date. It appropriately leaves active issues intact.

## Findings in priority order

1. **Conflicting request status — confirmed defect.** Accept and complete the Hermosa Creek request within one minute. Radio Room sees Completed and Request accepted together. Both steps exist in history. In index.html, cards → newestOf stops preferring the later step after the first equal-minute step replaces the row. Use request history sequence to break ties within a request. Verify both workspaces, including reopen and reassignment.
2. **A completed handoff can conceal an unmet need — workflow risk.** The radio message appeared in ICS 209 before completion. After the separate Fire update, neither ICS 209 nor Print summary mentioned sandbags. Viewer ICS 214 retained the text. ICS 201 did not list the original radio message as a structured resource order. For now, keep a partially fulfilled request open, update it in place and put independently fulfilled items on separate requests. Do not infer a new order from free text.
3. **The department log can omit work performed for another department — export gap.** OEM ICS 214 was identical before and after accepting and completing the medication request. The activity count stayed at 57. The history lives on the Call Center entry. Consider including dated acceptance and completion steps by acting department in ICS 214. Retain the original author. A completed request alone supplies no evidence of a medication delivery.
4. **Dates can mislead a shift reviewer — confirmed behavior.** Set the end to November 2 at 23:59. CR 203 shows the November 3 20:00 change. Dates selects matching cards with their latest state. It does not reconstruct historical status. Clarify this beside the range and flag changes outside the selected period. Print summary already distinguishes current conditions from dated events.
5. **Priority disappears with filters — confirmed behavior.** Select the full incident under Dates. The same four open requests remain counted, but Action required disappears and OEM's urgent item loses its pinned position. Preserve priority among matching cards without adding a second feed.
6. **Answering depends on how DECC filed the report — usability risk.** CR 240 offered Answer. The urgent CR 204 question filed as an incident offered Accept then Complete. To communicate the finding, Road & Bridge used Actions → Situation update → Submit and complete. Make an optional reply easier to discover. Keep one-press completion.
7. **Validation loses the operator's place — usability risk.** The validated report correctly leaves the pending filter. Returning to the new issue required Show all. Offer a direct link in the success message. The two CR 204 text reports remained separate. Preserve human review for linking because a road number alone cannot identify a crossing.

No runtime changes were made for this review. The highest-value regression checks are same-minute request ordering, dated prioritization and the receiving department's ICS 214 before and after a handoff.
