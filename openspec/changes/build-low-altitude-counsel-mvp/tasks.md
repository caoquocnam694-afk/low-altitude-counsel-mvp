## 1. Product Foundation

- [x] 1.1 Confirm MVP implementation route and whether the first build uses a custom web app or low-code prototype.
- [x] 1.2 Define the first pilot client profile or simulated drone enterprise profile for testing.
- [x] 1.3 Define user roles for law firm administrator, assigned lawyer, lawyer assistant, client administrator, and client viewer.
- [x] 1.4 Define seed dictionaries for business scenarios, material categories, risk severity, task status, service work type, and report sections.

## 2. Data Model And Access Control

- [x] 2.1 Implement client workspace records with enterprise profile, business scenarios, contacts, assigned lawyers, service period, and status.
- [x] 2.2 Implement workspace-level access isolation for client users and assigned law firm users.
- [x] 2.3 Implement audit fields for created by, created at, updated by, publisher, publication time, reviewer, and closure time.
- [x] 2.4 Add upload warning text for state secrets, sensitive geographic information, military-sensitive materials, and prohibited materials.

## 3. Materials Ledger

- [x] 3.1 Implement classified file upload for contracts, enterprise permits, personnel certificates, insurance policies, project documents, and other materials.
- [x] 3.2 Implement material metadata fields for category, owner workspace, uploader, upload time, review status, effective date, expiration date, and notes.
- [x] 3.3 Implement expiration reminder logic for time-bound materials.
- [x] 3.4 Implement internal extraction draft records linked to source materials.
- [x] 3.5 Implement a first-pass AI/mock extraction flow for key fields while keeping extraction output pending lawyer review.

## 4. Risk And Remediation Workflow

- [x] 4.1 Implement lawyer-created risk整改 tasks with severity, description, basis, recommended action, owner, due date, status, and linked materials.
- [x] 4.2 Implement status transitions for draft, published待整改, 整改中, submitted for review, rejected, and closed.
- [x] 4.3 Implement client evidence upload and submit-for-review behavior.
- [x] 4.4 Implement lawyer close and reject actions with required lawyer notes for rejection.
- [x] 4.5 Implement dashboard risk counts that include only published non-closed tasks and exclude drafts.

## 5. Lawyer Review And Publishing

- [x] 5.1 Implement an internal lawyer workspace listing pending extraction drafts, risk drafts, and report drafts.
- [x] 5.2 Implement edit-and-publish behavior for AI-assisted drafts.
- [x] 5.3 Implement client-facing visibility rules so unpublished drafts never appear in the client workspace.
- [x] 5.4 Implement review history showing AI draft text, lawyer-confirmed version, publisher, timestamps, and client submissions.

## 6. Client Dashboard

- [x] 6.1 Implement client overview with current risk counts, overdue tasks, upcoming expirations, recent lawyer service records, and monthly report access.
- [x] 6.2 Implement task list filtering by severity, status, owner, overdue state, and due date.
- [x] 6.3 Implement material list filtering by category, review status, and expiration warning.
- [x] 6.4 Keep visualization restrained and prioritize risk counts, overdue items, closures, and upcoming expirations over synthetic scoring.

## 7. Monthly Counsel Reporting

- [x] 7.1 Implement manual service work records for calls, meetings, policy interpretation, contract negotiation support, ad hoc consultations, and other counsel work.
- [x] 7.2 Implement monthly report draft generation from service records, published risks, closed tasks, overdue tasks, upcoming expirations, and lawyer notes.
- [x] 7.3 Implement lawyer review and release for monthly reports.
- [x] 7.4 Implement PDF export for reviewed monthly reports.

## 8. Validation And Pilot Readiness

- [x] 8.1 Create seed data for one pilot or simulated client workspace.
- [x] 8.2 Verify client users cannot view another client's workspace or unpublished lawyer drafts.
- [x] 8.3 Verify a full risk整改 loop from lawyer draft to client evidence submission to lawyer closure.
- [x] 8.4 Verify monthly report generation includes manual service records and risk整改 movement.
- [x] 8.5 Review whether any real AI provider can be enabled for pilot data after sensitivity and confidentiality assessment.
