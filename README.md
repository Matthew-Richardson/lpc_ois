# LPC OIS — Operational Information System

Browser-local fictional exercise prototype for La Plata County. **Simplicity is the primary design constraint.** Not a production system, authenticated service or public publishing tool.

## Current scope — activity log and map only
Public approval, verification queues and publishing UI are paused. Treat reports as confirmed for this fictional prototype; this is a workflow assumption, not actual source verification. No public release steps. No new review queue or approval actions. Historic approval metadata and prior records remain in storage; never use those flags as authorization to publish.
- Operations: newest-first activity spreadsheet, top entry, shared map, search, multi-department and linked/unlinked/significant filters. Description is the only required field for routine activity. Optional location, existing record, new operational record, incident and message details.
- Department tools: shortcuts into the same log for OEM, 911/Dispatch, Call Center, Communications, Road & Bridge and Durango Fire.
- Submission-only forms: new submissions and existing pending demo submissions enter the log directly and once, retaining raw submission and self-reported identity. Previously rejected submissions are not imported. No automatic creation of authoritative geographic records from submissions.
- Link a report at entry time or later. Associate it with an existing record, select coordinates, create a new record from the original report, or remove a link. Preserve the original activity ID, author, timestamp and description; keep link-change history.
- A located standalone report has its own map marker. Multiple reports linked to a located operational record share that record marker. Record status updates are immediate and recorded in the activity history. Inactive records remain accessible through history.
- Existing localStorage key and all prior data retained. Existing historical confirmation values are not rewritten; the UI does not distinguish confirmation states. New reports are marked confirmed for the prototype. No actual authentication, operational data or public publishing.

## Mapping
Leaflet/OpenStreetMap basemap; click internal markers to filter history, open record or prefill linked activity. New activity can pick an existing marker or a point; location text can be used without geometry. Record editor permits explicit coordinates. Active internal features and standalone located reports display; inactive features can be located through history. Search internal records and coordinates, with attempted Esri address geocoding (availability/authentication unverified). Reference overlays use the public ReadyLaPlata configuration:
- County boundary: https://gis.lpcgov.org/arcgis/rest/services/JS_website/Map_Pro/MapServer/83
- Live evacuation zones: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/LPC_Evac_Zones_View/FeatureServer/0, Live = 1
- Public road closures: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/EvacPOIs_view/FeatureServer/1, roadstatus = 'closed'
- Public point warnings/info: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/EvacPOIs_view/FeatureServer/0, pointtype IN ('roadclosed','warning','info')

Public reference layers are read-only and query every 60 seconds; failed refresh is identified. Real reference features are not fictional internal records and are not automatically imported. Evacuation demonstration records are points, not operational polygons.

## Production boundary
Private ArcGIS source layers/tables should eventually store all operational edits continuously. Future public approval, explicitly deferred, would automatically synchronize sanitized release fields and approved geometry to a separate publication source; public hosted views enforce ACTIVE = 1 AND PUBLIC_APPROVED = 1 at service level. Deactivation/withdrawal must remove visibility automatically. Delivery requires version tracking, retries, verified edit receipts, and explicit failure handling. Never report successful publication from a local approval. Native named-user authentication, permissions, licensing, isolated add-only Survey123 views, anonymous query/attachment denial tests, public allowlist and service-level withdrawal testing are prerequisites. No real county services are modified. No CJIS, patient or confidential resident information.

## Design references
- D4H Status Board Module: https://help.d4h.com/article/479-status-board-module-overview — compact spreadsheet records, linked map/log context.
- ArcGIS Mission actions panel: https://doc.esri.com/en/arcgis-mission/latest/manager/manager-mission-analyst-actions-panel.html — map and reporting in the same workspace.
- WebEOC overview: https://response.epa.gov/main/webeoc.aspx — shared daily operations and incident activity tracking.

Use the patterns, not the complexity of entire products. Do not add dashboards or features unless a concrete operational decision requires them.

## Validation / limitations
The December 17 simplification removes the approval and verification interface. JavaScript syntax and targeted model workflows (direct logging, idempotent submission import, linking existing reports, record creation and status updates, coordinate validation and history preservation) passed. Live browser interactions, network/CORS responses, external service performance, ArcGIS authentication and real publishing have not been validated. Prior implementation and design notes remain in Git history.
