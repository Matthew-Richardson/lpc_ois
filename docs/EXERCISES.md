# County tabletop exercises

[Watertower Fire](WATERTOWER_FIRE.md) covers May 6–8, 2026 with 385 activities. Choose Watertower Fire under Test incident or [open the offline version](../exercises/watertower.html). Rebuild just this file with `node scripts/exercises.cjs watertower`.

## Three comparison drills

In the main app, use **Test incident** below the header. Current · Fall flood returns to the original browser records. Wildfire, Flood · August and Plane crash / MCI each start with 221 or 222 activities and save separately. Switching reloads the page, keeps the workspace and clears unsubmitted drafts and filters. The main app retains its usual map and same-browser tab behavior.

## Blank test incident

**+ New** under Test incident opens an empty test incident with only the sample Address Book. Pressing it again starts another blank one; the message that follows offers Bring back the last one, once. The current fall flood and the drills are not touched.

## Standalone offline copies

Open [Wildfire](../exercises/wildfire.html), [Flood](../exercises/flood.html) or [Plane crash and mass casualties](../exercises/mci.html) in a browser. Rebuild them from the working index.html with `node scripts/exercises.cjs` at the project root. Each file is a separate fictional replay. Sites, times, hazards and decisions are invented for testing. Do not use these locations or reports for response.

Use the workspace picker in **one tab** to pass the exercise between participants. Each copy keeps changes in memory. Reload starts over. No live map, geocoder, county layers or cross-tab data sharing. The date range covers the historical script from 06:00 through 15:00. Clear Dates for new posts, which use the actual clock. Incident end marks the exercise cutoff. Remaining work is intentional.

| Drill | Command problem | Handoff to test |
|---|---|---|
| June 14 wildfire | Camps and trails empty while smoke disrupts transportation. Reception and livestock compete for space. | Search for Hermosa. Compare the host's vehicle list with SAR's findings. In Radio Room, identify the pending engine arrival sequence at Hesperus. |
| August 9 flood | Access fails at multiple crossings. School transport, wells and relief deliveries depend on different routes. | Check the Bayfield bus report and Ignacio water supply. Have Road & Bridge approve the Hesperus crew report against the restricted approach before Radio Room confirms a freight transfer point. |
| September 17 plane crash and MCI | A fictional crash near Ignacio creates competing demands for transport, family assistance, landing space and investigation support. | Compare the triage and transport reply with the Durango hospital reply. Neither establishes receiving capacity or a patient total. Identify the outstanding Hermosa landing site check. |

## Facilitator checks

1. Start as OEM. Locate the Call Center request for an inquiry point, accept it and reply with a fictional desk location. Complete it. In Call Center, verify the original request, recipient, reply and completion in Activity history.
2. Switch to Radio Room. Find the accepted request, relay a simulated result and complete it. Confirm OEM can distinguish acceptance from the result.
3. In Road & Bridge, review the six pending field observations. Add a matching one to its road and confirm the original author and wording survive. In Viewer, verify visibility without posting.
4. Find the full annex. Confirm food and water are still available. Compare the closed reception center, reopened road and resolved protective actions in history. Select the incident under Dates and inspect Print summary for shift handoff.

The flood drill contains 223 stored activities (including an Incident start at Monitor, a raise to Full activation, and a lower to Partial activation) and 13 issues. Wildfire and the plane crash have one more of each: the fire or crash itself, so it shows on the map (added once to drills already saved in a browser). The 42 requests include 40 completed, one accepted and one awaiting acceptance. Request history steps are additional and do not count towards these totals. The generator checks every enumerated ATTRS option, issue status vocabulary, date pairing and bidirectional participation by all seven posting departments. The three exercises share a workload for comparison. Matching tags and repeated prompts deliberately stress filtering. These are scripted records, not measures of responder performance.

## UI and ICS review

- **Retain** the department-first composer and optional assistance in the same submission. The one-card history lets a relief operator check who asked, who accepted and what changed. Full shelter with continuing services is a useful test of whether the reader understands the status.
- **Done 2026-12-19:** matching assignments now stay on top of a search, count or log filter. The original finding was: preserving awareness while filtering. In drawList, any search, date, count or log filter suppresses Action required grouping. Keep matching assignments first within the filtered feed and make clearing a search as obvious as clearing Dates. Test with the two pending requests above.
- **Next** distinguish a completed communication from a resolved condition. In the crash replay a completed hospital radio check still leaves capacity unknown. Keep the latest substantive reply alongside completion in Summary and test whether a relief operator can state the unresolved fact without opening history.
- **Reduce duplicate reading** by retaining the original report when requesting assistance directly on it. Separate questions and field entries can repeat a location and fragment the story. Use the current issue-link choices where appropriate. Do not merge by proximity.
- **Operational limit** is distribution. The normal app shares only within browser storage on the same origin. Independent devices cannot see one another's acknowledgments. Neither the prototype nor these replays establish a shared authoritative incident log or patient accountability system.
