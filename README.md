# LPC OIS — Operational Information System

## Purpose
A continuous, permission-aware operational history and common operating picture for La Plata County. Routine operations do not require an incident. Department tools share core data; OEM coordinates information without owning every departmental workflow.

## Prototype v0.10
Open index.html or use GitHub Pages. Fictional browser-local data only. Never enter real resident, patient, dispatch, infrastructure-sensitive or confidential information. The role selector simulates permissions; it is not authentication or security. Messages do not transmit to another device. No live public publishing.

## Core model
- Activities: timestamped history, author, source tool, department, optional incident and feature link.
- Features/cases: persistent issue identifier, current status, location, flags and related history.
- Messages: specialized activities with source, priority and acknowledgment; urgent traffic continues via established procedures.
- Actions: future linked assignments, owner, status and completion history.
- Incidents: optional associations; future many-to-many relationship.
- Authorization and audit: server-enforced roles, department scope, public approval and append-only audit in production.

## Direction
1. Consolidate Command into quick entry, review/acknowledgment queue, recent activity and feature management.
2. Share common entry and review components across department configurations. Keep specialty forms only where operationally justified.
3. Use department + authority (Command, lead, contributor, viewer), with delegated publishing and technical administration separate.
4. Preserve explicit confirmation, public-safe wording and independent activity/feature approval. Acknowledgment is not verification or completion.
5. Keep active maps independent of historical logs. A resolved feature leaves the active map; an approved resolution notice can remain in PIO history.
6. Use individual ArcGIS organizational identities; no Microsoft Entra dependency. Keep operational data and permission assignments in ArcGIS. Use ArcGIS Online as the sole data backend, with named-user operators and public submission-only Survey123 intake. Prefer native secured services; an OEM-managed action API remains an optional enforcement layer, not a licensing workaround.

## Production gates
| Gate | Acceptance criteria |
| --- | --- |
| UX | Staff complete routine entry in seconds; no mandatory incident; Command can act without department lead availability. |
| Data | Stable IDs, feature relationships, timestamps/timezone, controlled domains, immutable change events, safe migration and exports. |
| Identity | County-approved SSO, named identities, group membership lifecycle and revocation, no client role switch in production. |
| Authorization | API/service rejects unauthorized reads and writes including flags, attachments and direct requests; test every role; restricted records never enter shared/public views. |
| Public routing | Dedicated sanitized output; authorized explicit release; approval version, withdrawal, retry, freshness and successful-publication evidence; independent manual update path. |
| Reliability | Shared multi-user persistence, concurrency/version checks, idempotent writes, offline capture and reconciling, backup/restore drills. |
| Operations | County IT approval, records retention and privacy review, accessibility/mobile tests, ownership/support documentation and exercise testing. |

## Pilot
Start with Command plus Road & Bridge, with ESF 2 message relay and PIO preview as the first cross-department workflows. Test in an isolated exercise environment before any real data or public integration. Validate field collector submission, departmental confirmation, cross-department Command edits, approved public preview, reopen/withdrawal, history exports, message receipt acknowledgment, denied direct API access and outage fallback.

## Current limitations
Single-file browser prototype; localStorage is not a shared database or secure storage. No actual authentication, cross-device message delivery, live county GIS integration, server-side audit, public publication or offline synchronization. Prototype maps use an external basemap and fictional records. Syntax and selected model checks are not full browser or security tests.

## ArcGIS authorization proof of concept (2026-12-16)
The application permission table is not a security boundary. Do not grant contributors direct unrestricted edits to authoritative services. The current working assumption is ArcGIS Online storage with native protected views and named-user operators. A small trusted action API may be evaluated if needed for action-level enforcement; actual hosting, credential provisioning and deployment still require county IT approval.

Use isolated fictional services and named test accounts: two contributors with identical permissions, one department lead, two Command administrators, and one viewer. Keep source services private. Test direct REST requests using each account, not just UI controls.

| Action | Contributor | Own-department lead | Command |
| --- | --- | --- | --- |
| Add activity or observation | Allow | Allow | Allow |
| Confirm or change authoritative status | Deny | Allow | Allow |
| Change another department's authoritative status | Deny | Deny | Allow |
| Approve public release | Deny | Deny unless explicitly delegated | Allow |
| Modify permission assignments | Deny | Deny | Allow only delegated administrators |
| Rewrite another person's attribution or audit history | Deny | Deny | Deny through operational interface |

Also test restricted message reads, direct access to source items, attachment access, revocation, and attempts to alter protected fields through applyEdits. Record actual responses and resulting stored records. A hidden button is not a passing test. Do not connect production data until these checks pass. Existing role-only history must remain unattributed to individuals rather than guessed. No live services or credentials are needed for this planning step.

## Agreed security priorities (2026-12-16)
- Prevent accidental public disclosure above all: private source services, physically separate sanitized public output, default deny anonymous access to internal data, explicit release and withdrawal, no automatic attachment transfer.
- Make consequential internal mistakes difficult without imposing approval steps on routine activity entry. Use four reusable authority levels, departmental scope, separately delegated publishing and user-administration capabilities, and individually attributed audit events.
- Treat authenticated staff as collaborators, not adversaries, while retaining server-side authorization, protected audit attribution, and safeguards against compromised accounts or direct requests. No shared credentials.
- OEM controls onboarding, assignments, publishing privileges and routine configuration in OIS; county-approved infrastructure owners control secrets, service identities, deployment and recovery. No Entra dependency or additional operational database is required by the preferred design.

### Proposed publication contract
The public projection contains only a separate public record identifier, intentionally approved public wording, and explicitly reviewed public geometry when appropriate. Never copy private descriptions, employee identities, attachments, source links, internal IDs, incident notes, permissions or audit fields. A publisher previews the exact output, confirms it, and the API verifies identity, current record version and authority before writing to a separate public service. Material changes invalidate approval. Withdrawals are tracked independently from internal resolution. Publication success requires actual service confirmation; a local approval flag is not proof of delivery. Keep the existing manual public update path independent.

### Prototype v0.10 behavior
A sanitized preview uses an explicit field allowlist and excludes messages/restricted records. New or materially changed public approvals require a deliberate preview/confirmation before browser-local save. This is a UX safeguard only, not a live publication API or security boundary. No real data or credentials should be entered.

## Working development assumption — ArcGIS-only data backend (2026-12-17)
This supersedes earlier independent database alternatives for prototype planning. Do not deploy services or configure real accounts yet.

- Named ArcGIS operators: OEM, R&B leadership, Call Center, ESF 2 radio room/911, Durango Fire and other authorized GIS/PIO personnel as needed. Use existing suitable individual licenses where permitted; no shared credentials or proxy access for unlicensed users. Planning baseline: 3 OEM, 1 R&B lead, 4 Call Center, 5 radio room/911, 2 Durango Fire; 15 total, 10 assumed existing, 5 incremental. Verify actual license types, privileges, external agency sharing and contract terms.
- Public submission-only contributors: R&B field workers and other personnel submit through two proposed Survey123 forms (R&B field report; general activity/message). No private read, update, delete or attachment retrieval access. Self-reported names and worker-specific prefilled links are not authentication. A worker may suggest an assignment but authoritative routing is determined by approved department configuration, never trusted from anonymous input. R&B leadership receives the R&B queue; general activity/message routes to its configured department or Command. Command provides fallback review.
- Intake: immediately visible to authorized operators as unverified; routine activities need no manual acceptance to be visible. Damage/closure observations require authorized confirmation before changing authoritative status. General messages require recipient acknowledgment, not automatic confirmation. Preserve submission ID, claimed reporter, received time, optional occurrence time, source, review state, reviewer identity/time and linked activity/feature ID. Make processing idempotent and preserve original report. No sensitive dispatch, CJIS, patient or confidential resident data in public forms.
- Proposed services: LPC_OIS_Intake (private source plus isolated public add-only survey views), LPC_OIS_Operations (private), LPC_OIS_Admin (restricted private), LPC_OIS_Public (separate sanitized public read-only output). Separate restricted communications further if native access controls require it. Never expose authoritative operational layers through intake endpoints. Public form availability is not public approval of submitted content.
- Director privilege administers assignments; publisher privilege is separate. ESF 2 is radio/911 and general message relay; ESF 15 is External Affairs/PIO. No new department-specific forms unless operationally justified.
- Isolated acceptance tests before deployment: anonymous submission succeeds but query (including counts), update, delete, export and attachment retrieval fail; private source and administrative data are inaccessible anonymously; test authenticated role boundaries and direct REST access, routing spoofing, duplicate processing, malicious submissions/rate controls, attachment limits, public allowlist and withdrawal. Check whether native views and groups actually enforce required boundaries; do not equate UI permissions with security. Confirm licensing and county approval before real data or public endpoint creation.

Next prototype milestone: fictional submission-only forms and departmental intake review queue, without changing existing localStorage records or making any network submissions. No Supabase, external database, actual ArcGIS authentication or live integration is authorized by this planning decision.

## Simplified operations workspace (2026-12-17)
This is the current UX direction, superseding earlier dashboard/navigation plans. Two primary destinations: Operations (split spreadsheet log and map) and Department tools. Newest activities at bottom, persistent blank entry below log, optional fields appear only after typing. Keep row-level actions contextual: open details, zoom to accessible linked geometry, open linked operational record. Status cell colors are supplemental to text; routine entries require no extra approval. Public column distinguishes local approval of an activity from approval of its linked feature; neither means published. No public delivery receipt exists yet. Inactive linked geography can be inspected without reactivating the feature. Search and compact filters support review, significant, linked and public-approved records. Preserve local records and existing permission checks. No additional primary pages unless explicitly justified.

Working access tiers: anonymous submission-only via proposed Survey123 field, office and general forms; named Viewer; approximately 10–15 named Editors including designated Directors, with Director administration and Publisher privilege separate. Department assignments primarily tailor the workspace. Granular authorization design deferred; actual private-data and publication boundaries must be enforced at service level. No live connection or actual authentication yet.

Next: improve the end-to-end intake-to-record workflow and streamlined department logs within the existing layout; avoid new dashboards, redundant records, navigation or routine approval steps. Before implementing real publishing, require service-confirmed delivery, version tracking, withdrawal and retry. Browser-local prototype only; full browser testing still required.

## Continuous ArcGIS updates and public active view (2026-12-17)
Only road reports (road hazards, closures, road-related bridge/culvert damage) and evacuation zones are eligible for public release. Raw activities, submissions, communications, resources and other records remain private. Approval is on an authoritative record, never its activity history.

Production intent: save operational edits to the private ArcGIS source as they occur; authorized public approval automatically upserts the reviewed, sanitized projection to a separate private publication-source layer using a stable public ID. No second manual push button. Public hosted feature layer views are read-only, with service-level definition ACTIVE = 1 AND PUBLIC_APPROVED = 1 (integer domains). Separate road and evacuation geometry layers as needed; public schema only contains intentionally released fields and geometry. Do not expose a view of raw operational history. For a previously released record, deactivation or withdrawal must automatically set the publication source visibility flags to zero; preserve history. Material changes to released wording, geometry or other public facts require reapproval; unrelated internal updates do not. On a failed sync do not claim success; surface pending/error and retry/reconcile, especially failed withdrawal. Mark published only after successful ArcGIS edit and verification of view visibility. Configure ReadyLaPlata refresh/cache settings to match operational needs. Service-level controls and anonymous REST query tests required; map display filters alone are not security. No live services or authentication are configured by this planning decision.

## Activity history versus current operational state (2026-12-17)
The spreadsheet is a chronological history, not a table of current feature statuses. Each row describes one activity with its own timestamp, author, location and status. Its public-action cell is blank unless that particular row records a public approval, withdrawal or removal from the active view. Linking to an approved feature must never make unrelated activity rows appear approved. The linked record/map shows current status; the linked-history filter header can show current public eligibility/state separately. Keep stable colored record identifiers and map links, without repeating long record titles in every row. Public approval history is recorded only after the explicit approval confirmation succeeds, with actor and time. Reuse the action row when appropriate; otherwise append a separate release event. Preserve older activity rows; do not infer approval events from current feature flags. One known fictional seed approval is recognized explicitly. The local preview includes only active, approved eligible features. This is a simulation of approval and removal, not evidence of ArcGIS delivery. Future service-confirmed publication and failed sync events must be independently attributable to the exact version/action. No live publishing or changes to county services.

## Shared operational access (2026-12-17; supersedes earlier role matrix)
For the current prototype, only six named internal operator groups: OEM, 911/Dispatch, Call Center, Communications, Road & Bridge, Durango Fire. All six share operational read/edit/review/acknowledgment access; no granular department or viewer permission matrix is being developed now. Department assignments tailor specialized tools and individual attribution, not access to records. Other personnel, including R&B field and office reporters without operational accounts, use submission-only public Survey123 forms. The public-form demo is not an account tier and is not a security boundary. The existing role switch is simulated; no real account provisioning or authentication has been performed. The operational data must still be private in production; no CJIS, patient, sensitive dispatch or confidential personal records. Keep named individual identities and audit, public type allowlist, explicit public review and separate sanitized publication views. OEM-only public approval remains the prototype default, pending actual publisher designation. Existing historical departments and records remain intact. The earlier planning assumption of approximately 10–15 editors is not a verified license count. The map search and ReadyLaPlata reference-layer integration remain pending after the earlier source-patch failure; do not claim they are deployed.

## Map and multi-department filtering (2026-12-17)
The operations spreadsheet supports simultaneous department selections, text search and state filters. The bottom activity entry exposes map selection after typing: select an existing accessible OIS marker to link its operational record, or choose coordinates for an unlinked observation. Map marker clicks open linked history; popup actions support linking a new activity. Row map links zoom to the existing operational record. The map search supports accessible record names/IDs and coordinates plus an attempted anonymous Esri address lookup; geocoder service availability/authentication still needs browser verification. ReadyLaPlata public reference overlays use the county boundary, LPC_Evac_Zones_View/0 (Live=1), EvacPOIs_view/1 (closed roads) and EvacPOIs_view/0 (roadclosed, warning, info), with read-only query refresh every 60 seconds and layer toggles. These external reference features are not OIS records, and no automatic import or live edits are performed. Browser/CORS/service response and interactive map behavior require end-to-end testing. No production authentication, publication or county service changes.

## Newest-first operations and review queue (2026-12-17)
Supersedes the earlier bottom-entry/oldest-first layout. Place activity entry above the filters and log, sort by occurrence newest first with creation time as tie-breaker, and load earlier activities below. A single contextual Review button counts pending submissions, unconfirmed active eligible operational features, and explicitly requested public release reviews. Accepting a submission only records it internally; confirming facts does not publish; operators request public review on a confirmed road/evacuation feature; OEM reviews exact public wording, approves or keeps internal, and can withdraw approval. Routine activities require no approval. Material feature changes clear stale approval and pending requests. Release actions are recorded in the activity history on their own rows. The public preview is local only; automatic ArcGIS synchronization remains a future integration. No live services changed. Full browser testing remains necessary.
