# LPC OIS — Operational Information System

## Purpose
A continuous, permission-aware operational history and common operating picture for La Plata County. Routine operations do not require an incident. Department tools share core data; OEM coordinates information without owning every departmental workflow.

## Prototype v0.9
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
6. Use individual ArcGIS organizational identities; no Microsoft Entra dependency. Keep operational data and permission assignments in ArcGIS. Validate service-level controls before selecting an enforcement architecture.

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
The application permission table is not a security boundary. Do not grant contributors direct unrestricted edits to authoritative services. Evaluate two alternatives without deploying either: ArcGIS-only protected views and append-only observations, or an independently hosted trusted action API if granular enforcement cannot be achieved natively. The latter requires explicit approval because it is not ArcGIS-only hosting.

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
