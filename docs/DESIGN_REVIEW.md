# Product and workflow review

> Historical: this reviews the earlier single-workspace design. The department workspaces that replaced it are defined in AGENTS.md, which takes precedence. The data-preservation criteria below still apply.

Reviewed 2026-12-18. This is an independent source-code and product-pattern review of the starting implementation. Findings below are a baseline for the current iteration, not a claim that each remains unfixed or that browser testing has passed. See the testing results for executed evidence.

## Product decision

Keep the existing activity-log/map workspace. The primary unit of work is a report; an operational issue groups related reports and holds current status. A routine report needs only a description. Location and issue association are optional. All reports are confirmed. Receipt acknowledgment means the recipient received a message, never that a report was approved.

An operator should enter an observation once, associate it without retyping, and move between its chronology and geographic context. A new dashboard, approval queue, publishing surface, external layer catalog, or production backend would undermine this iteration's scope. The map is a geographic index of the same records, not a separate data-entry system.

## Comparable products and useful patterns

These are design references, not procurement recommendations or claims of feature parity. Sources are official vendor documentation reviewed on the date above.

| Reference | Observed pattern | Application to LPC OIS |
| --- | --- | --- |
| [D4H: Status Board Module Overview](https://help.d4h.com/article/479-status-board-module-overview) | The same operational item can be viewed with contextual map and log panels. | Preserve the adjacent log/map and make issue history one direct action; avoid duplicating report entry into department-specific databases. |
| [D4H: Viewing the Audit Trail](https://help.d4h.com/article/459-viewing-the-audit-trail) | Changes have an audit trail, including a view for a particular item. | Keep original report identity and content; show association changes and issue updates where an operator examines the report. |
| [ArcGIS Mission: Reports feed](https://doc.esri.com/en/arcgis-mission/latest/manager/manager-mission-analyst-reports-feed.html) | A recent-first report feed opens report detail and exposes a direct geographic view. | Retain recent-first reports, readable details, and a direct Map action. Keep routine reporting possible without geometry. |
| [Juvare WebEOC: Event Reporting](https://docs.juvare.com/webeoc-onnexa/board-list/board-event-reporting.htm) | Activity and significant-event views use map-enabled records, with expandable detail. | Make significance a filter over the same activity records; progressively reveal optional information rather than create another queue. |
| [Juvare WebEOC: Use Boards](https://docs.juvare.com/webeoc-onnexa/help/boards/boards-overview.htm) | Shared forms/boards present incident information without duplicate entry. | Link multiple departments' reports to one operational issue; preserve each department's observation and attribution. Browser-local OIS does not provide WebEOC's shared multi-user delivery. |

ArcGIS Mission's [official overview](https://www.esri.com/en-us/arcgis/products/arcgis-mission/overview) identifies the product as deprecated. Its documented feed/map interaction remains a useful historical pattern; this review does not recommend adopting it.

## Acceptance criteria for this iteration

These criteria operationalize the user's simplicity contract. They are implementation targets derived by the development team, not additional operational policy.

1. **Fast logging:** from Operations, enter only a description and save with one submission action (button or Enter). Optional details remain collapsed until requested; the saved report is visible and keyboard focus returns to entry.
2. **No duplicate entry:** link a saved report or create an issue from it without retyping description, author, department, or timestamps. Linking, relinking, and unlinking preserve these original fields and display association history.
3. **Clear form scope:** every editable field shown in a workflow is saved by that workflow. Association editing cannot imply that original occurrence time or message status will change when they will not.
4. **Recognizable issues:** issue choices include a human-readable location/title and current status; log rows provide enough context to distinguish issues without memorizing IDs. Selecting an existing issue does not create another one.
5. **Map consistency:** a located standalone report has one marker; reports linked to a located issue share that issue's marker. Active issues appear by default, inactive issue history remains accessible, and text-only location is not falsely presented as mapped.
6. **Honest map scope:** map labels explain marker meaning and whether log filters also apply to the map. Map selection and coordinate entry do not silently erase existing narrative.
7. **Status and chronology:** issue updates appear immediately and produce history. A report's original observation is distinct from an issue's current description. Changing an issue does not rewrite its supporting reports.
8. **Discoverable recovery:** search/filter empty states provide a way to return to all activity. Map or address-service failure leaves the activity log usable. Invalid input preserves the draft and gives actionable feedback.
9. **Data preservation:** invalid/unavailable storage never silently overwrites existing records; stale tabs cannot overwrite newer work unnoticed. Reload preserves successfully saved reports and associations.
10. **Scope discipline:** no publishing or report-approval controls, no writing to ReadyLaPlata or county services (read-only map layers were added 2026-12-18), and no required new fields for routine reporting. Fresh fixtures use current terminology while existing history remains intact.
11. **Usability evidence:** inspect desktop and narrow-screen screenshots and exercise actual browser interactions, including keyboard entry and the map. Record any horizontal scrolling or external-service limitations honestly.
12. **Scenario evidence:** execute at least 30 named fictional emergency-management scenarios spanning multiple departments. Each has input, expected outcome, actual assertion/result, and coverage of log/link/map behavior. Review simplicity, clarity, clicks, duplicate entry, and usefulness across workflow classes; repeat failures after corrections.

## Baseline findings and priorities

| Priority | Starting behavior / evidence | Operational effect | Recommended correction |
| --- | --- | --- | --- |
| P1 | `load()` catches malformed storage and returns seed; boot may save fixtures. | Existing exercise records can be obscured or overwritten after a failed load. | Preserve the stored value; show a clear recovery state and block destructive saves. |
| P1 | `save()` writes the complete database without checking other tabs. | An older tab can replace newer reports. | Compare the last-read stored snapshot before writing; explain stale-state recovery. |
| P1 | `drawEntry()` opens details on any description input. | Routine logging unexpectedly expands into a large form and pushes history away. | Keep details opt-in; automatically open only for explicit linking/location workflows. |
| P1 | Association editing displays occurrence time, incident, type, significance, and receipt controls, but `associateActivity()` ignores those edits. | Users can reasonably believe an edit was saved when it was discarded. | Hide unrelated controls in association mode; clearly identify immutable report content. |
| P1 | `linkHistory` is stored but `showActivity()` does not present it. | A corrected association lacks a visible explanation for operators. | Display actor, time, old issue, and new issue in report detail. |
| P2 | Log issue links primarily display generated IDs. | Operators must open records to understand what reports concern. | Show readable issue context alongside a stable identifier. |
| P2 | Map lacks a marker legend and does not follow log filters. | Filtering a department can imply an inaccurately scoped geographic picture. | State the map scope and show concise marker meanings. Retain the shared overview unless a filter change is deliberate. |
| P2 | Association save appends history even if no association or location changed. | Repeated saves add noise to an audit trail. | Treat an unchanged save as a clear no-op. |
| P2 | New-issue creation validates truthiness of location, not consistently trimmed content. | Whitespace can create an operational issue with no useful location. | Normalize and validate meaningful location text. |
| P2 | Map search has asynchronous responses without a per-search sequence guard. | An earlier slow address result can replace a later query's results. | Ignore stale responses and preserve the latest query's context. |
| P2 | Fresh seed content uses obsolete public approval language. | Training examples contradict the confirmed-report model. | Update newly generated examples only; do not rewrite saved records. |
| P3 | Narrow-screen table has a 480px minimum width. | Small screens require horizontal scrolling to see all columns. | Verify usable scrolling and critical actions; avoid a broad mobile redesign without evidence of a blocking defect. |

## Workflow evaluation rubric

Count deliberate control activations; typing text is not a click. Targets below describe the primary path from the visible Operations workspace and exclude map navigation needed to find a point. They are inspection targets, not measured timing claims.

| Workflow | Simplicity / click target | Information clarity | Duplicate entry check | Operational usefulness |
| --- | --- | --- | --- | --- |
| Routine report | Type and Save/Enter; one submission | Description and author/department visible | No required location, issue, or repeated identity | Capture radio updates and coordination calls immediately |
| Located standalone report | Details, Pick location, map point, Save | Distinguish text location from coordinates | Preserve description while picking | Record an observation before deciding it is an issue |
| Link existing report | Link action, issue selection, Save | Visible destination title and status | Original description/identity/time unchanged | Consolidate different departments' observations |
| Create issue from report | Link action, choose kind, location if absent, Save | Explain that one issue is being created | Reuse original narrative/location | Escalate an operational pattern without recopying the report |
| Correct wrong association | Detail/link action, choose destination or None, Save | Show previous and new associations in history | No replacement report | Repair mistaken grouping without losing evidence |
| Review issue chronology | One History action from a linked row | Clear selected issue and chronological observations | Read existing reports | Support shift handoff across departments |
| Update issue status | Open issue, change status, Save | Separate current issue state from original reports | No requirement to repeat description | Reopen road or resolve utility issue with history |
| Locate a report/issue | One Map action when coordinates exist | Marker and popup match selected record | Do not enter location twice | Understand geographic overlap and access consequences |
| Search/filter | Search or choose department, with clear reset | State log filter and map scope independently | No alternate filtered copies | Reduce noise without losing the shared picture |
| Failed save/service | Explain problem inline; retain draft | No false success | Retrying must not duplicate records | Continue useful logging during service interruption |

The scenario suite should cover flooding, winter weather, wildfire, utility disruption, hazardous-material response, shelter support, health coordination, access restrictions, resource movement, and shift handoff. Include corrected locations, mistaken links, repeated imports, inactive issues, unlocated reports, and unavailable services. These are fictional software exercises, not tactical response guidance.
