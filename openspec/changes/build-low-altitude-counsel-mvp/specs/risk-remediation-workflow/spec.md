## Purpose

Turn low-altitude legal counsel observations into trackable整改 work so clients and lawyers can see risk ownership, due dates, evidence, review status, and closure.

## ADDED Requirements

### Requirement: Risk task creation
The system SHALL allow lawyers to create risk整改 tasks with risk description, severity, legal or regulatory basis, recommended action, owner, due date, and status.

#### Scenario: Lawyer creates risk task
- **WHEN** a lawyer saves a risk task with all required fields
- **THEN** the system adds the task to the client workspace and includes it in risk counts according to its status and severity

### Requirement: Task status workflow
The system SHALL support the statuses draft, published待整改, 整改中, submitted for review, closed, and rejected.

#### Scenario: Client submits evidence
- **WHEN** a client uploads整改 evidence for a published task and submits it
- **THEN** the system changes the task status to submitted for review and notifies the assigned lawyer

#### Scenario: Lawyer closes task
- **WHEN** a lawyer confirms the整改 evidence resolves the issue
- **THEN** the system marks the task closed, records the lawyer, and records the closure time

#### Scenario: Lawyer rejects evidence
- **WHEN** a lawyer determines the整改 evidence is insufficient
- **THEN** the system marks the task rejected and requires a lawyer note explaining what remains to be fixed

### Requirement: Risk counts are status-aware
The system SHALL calculate visible risk counts from published, non-closed tasks and SHALL exclude drafts from client-facing risk totals.

#### Scenario: Draft risk exists
- **WHEN** a lawyer has created but not published a high-risk draft task
- **THEN** the client-facing dashboard does not include that draft in high-risk totals

