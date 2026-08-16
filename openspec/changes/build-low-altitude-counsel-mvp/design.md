## Context

See `proposal.md` for motivation. The project currently has source PDFs, OpenSpec scaffolding, and no implemented application. The MVP must validate whether low-altitude enterprise clients value visible counsel service delivery before investing in complex SaaS, map, airspace, or private-deployment infrastructure.

## Goals / Non-Goals

**Goals:**

- Build a narrow counsel-service workflow around client workspace, material ledger, risk整改 tasks, lawyer publishing, and monthly reporting.
- Keep AI as an internal drafting aid for extraction and risk suggestions, not as the final legal opinion provider.
- Preserve auditability for lawyer review, published content, client整改 evidence, and report release.
- Make the system useful for a law firm delivering retained counsel services to drone and low-altitude enterprises.

**Non-Goals:**

- No real-time airspace approval integration in MVP.
- No operational flight dispatch, route planning, or flight telemetry storage.
- No automatic final legal conclusions without lawyer review.
- No full private deployment promise in MVP, though the data model and AI boundary should avoid blocking it later.
- No broad low-altitude legal encyclopedia or public-facing marketing site.

## Decisions

1. **Use a project workspace model instead of a generic knowledge base.**
   - Rationale: The real workflow starts with a retained client and its ongoing matters, not with a legal question.
   - Alternative considered: A chatbot-first legal assistant. Rejected because it hides service work and produces weaker client stickiness.

2. **Represent legal observations as risk整改 tasks.**
   - Rationale: A risk without owner, due date, evidence, and review status is hard for clients to act on and hard for lawyers to show as delivered work.
   - Alternative considered: Static risk report only. Rejected because it does not support ongoing counsel service or renewal conversations.

3. **Keep AI output internal until lawyer publication.**
   - Rationale: The law firm must control professional responsibility and avoid presenting unreviewed model output as legal advice.
   - Alternative considered: Direct client-facing AI answers. Rejected for professional risk and trust concerns.

4. **Track service work manually as first-class records.**
   - Rationale: Much retained counsel value happens outside uploaded documents, such as calls, meetings, policy explanations, and negotiation support.
   - Alternative considered: Counting only system-generated tasks and files. Rejected because it under-represents actual law firm work.

5. **Defer scoring-heavy visualization.**
   - Rationale: Risk counts, overdue items, closures, and upcoming expirations are more credible than a synthetic score in MVP.
   - Alternative considered: Prominent 100-point compliance score and radar chart. Deferred because it may look polished while being legally contestable.

## Risks / Trade-offs

- [Risk] Clients may not upload enough materials for the workflow to become useful. → Mitigation: Allow lawyers to create risk tasks and service records manually, then use the system as a service-delivery layer even before AI extraction is mature.
- [Risk] AI extraction may misread certificates, contracts, or insurance policies. → Mitigation: Treat extraction as draft only, require lawyer confirmation, and preserve source-file links for review.
- [Risk] Sensitive low-altitude materials may be uploaded accidentally. → Mitigation: Add clear upload warnings, role-based access control, and avoid storing flight telemetry or sensitive geographic datasets in MVP.
- [Risk] The product may drift into a generic SaaS platform. → Mitigation: Keep MVP packaging as law firm retained-counsel delivery, with lawyer review and monthly reports as the primary value.
- [Risk] Monthly reports may become shallow if based only on automated counts. → Mitigation: Include manual service records and lawyer notes as required report source data.

## Migration Plan

1. Start with one internal law firm workspace and one pilot client workspace.
2. Seed common material categories, risk severity levels, task statuses, and monthly report sections.
3. Run the first pilot with manual entry plus limited AI extraction drafts.
4. Review whether the pilot client checks the dashboard, responds to整改 tasks, and uses the monthly report in renewal or management discussions.
5. Expand only after the service workflow proves useful.

Rollback is low-risk for MVP: export client materials, task history, and report records before disabling the workspace if the pilot is discontinued.

## Open Questions

- Which first pilot client or simulated client profile should be used for implementation testing?
- Should the first export format be PDF only, Word only, or both?
- Which AI provider is acceptable for pilot data after sensitivity review?
