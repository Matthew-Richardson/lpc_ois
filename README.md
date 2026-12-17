# LPC OIS — Operational Information System

Browser-local fictional exercise prototype for La Plata County. **Simplicity is the primary design constraint.** Not a production system, authenticated service or public publishing tool.

## Workspace
- Operations: one newest-first activity spreadsheet and one operational map. Enter an activity at the top. Description is the only required field for routine activity. Optional department, location, incident, link, record type and message receipt details. Search, multi-department and state filters. Stable neutral record IDs; color only meaningful statuses, never entire linked chains.
- Review: one attention queue with issue summaries. Select one item to see its issue, current facts, latest supporting history, earlier history on demand and relevant decision controls. Incoming acceptance, factual verification, public review and message receipt are different decisions. No approval for routine activities.
- Department tools: shortcuts into the same entry workflow for OEM, 911/Dispatch, Call Center, Communications, Road & Bridge and Durango Fire. No duplicated departmental databases or complicated role matrix. Other contributors use submission-only forms; real Survey123 configuration is not implemented.

## Data model and flow
An activity is historical. An operational record holds current status and optional geometry. Many activities can link to one record. A new record is deliberate, not created for every observation. Accept a submission into the log, link it to an existing record or create an unverified road record when location is provided. Verify facts with a source and selected status; optionally request public review in the same action. Only eligible road reports (including road hazards/closures and road-related culvert/bridge damage) and evacuation zones can be publicly approved. OEM is the simulated publisher. Approval changes the record and appends an individually attributed historical event; it never changes the approval display of unrelated activities. Reopening or resolving hides an active approved record while retaining history. Material changes withdraw stale approval and require new verification/review. The preview only contains active, approved eligible records. No ArcGIS delivery is simulated as successful.

The existing localStorage key lpc-ois-demo-v2 is retained. Original legacy migration and expanded exercise dataset are preserved. Two additional fictional review examples are inserted once by ID without replacing existing records. No credentials or real incident records. Existing data may contain earlier department names, identities and events; these remain valid history.

## Mapping
Leaflet/OpenStreetMap basemap; click internal markers to filter history, open record or prefill linked activity. New activity can pick an existing marker or a point; location text can be used without geometry. Record editor permits explicit coordinates. Active internal features display; inactive ones can be located through history. Search internal records and coordinates, with attempted Esri address geocoding (availability/authentication unverified). Reference overlays use the public ReadyLaPlata configuration:
- County boundary: https://gis.lpcgov.org/arcgis/rest/services/JS_website/Map_Pro/MapServer/83
- Live evacuation zones: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/LPC_Evac_Zones_View/FeatureServer/0, Live = 1
- Public road closures: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/EvacPOIs_view/FeatureServer/1, roadstatus = 'closed'
- Public point warnings/info: https://services2.arcgis.com/ilLrLpXfElYxSy9y/ArcGIS/rest/services/EvacPOIs_view/FeatureServer/0, pointtype IN ('roadclosed','warning','info')

Public reference layers are read-only and query every 60 seconds; failed refresh is identified. Real reference features are not fictional internal records and are not automatically imported. Evacuation demonstration records are points, not operational polygons.

## Production boundary
Private ArcGIS source layers/tables should eventually store all operational edits continuously. Public approval automatically synchronizes sanitized release fields and approved geometry to a separate publication source; public hosted views enforce ACTIVE = 1 AND PUBLIC_APPROVED = 1 at service level. Deactivation/withdrawal must remove visibility automatically. Delivery requires version tracking, retries, verified edit receipts, and explicit failure handling. Never report successful publication from a local approval. Native named-user authentication, permissions, licensing, isolated add-only Survey123 views, anonymous query/attachment denial tests, public allowlist and service-level withdrawal testing are prerequisites. No real county services are modified. No CJIS, patient or confidential resident information.

## Design references
- D4H Status Board Module: https://help.d4h.com/article/479-status-board-module-overview — compact spreadsheet records, linked map/log context.
- ArcGIS Mission actions panel: https://doc.esri.com/en/arcgis-mission/latest/manager/manager-mission-analyst-actions-panel.html — map and reporting in the same workspace.
- WebEOC overview: https://response.epa.gov/main/webeoc.aspx — shared daily operations and incident activity tracking.

Use the patterns, not the complexity of entire products. Do not add dashboards or features unless a concrete operational decision requires them.

## Validation / limitations
The December 17 rebuild replaces the prior UI rather than adding another set of pages. JavaScript syntax and targeted model workflows (creation, intake, confirmation, approval, withdrawal/inactive visibility, history, receipt, data preservation) were tested. Live browser interactions, network/CORS responses, external service performance, ArcGIS authentication and real publishing have not been validated. Prior implementation and design notes remain in Git history.
