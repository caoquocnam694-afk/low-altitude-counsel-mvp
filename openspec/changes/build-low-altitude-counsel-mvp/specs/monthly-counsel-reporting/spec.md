## Purpose

Generate a recurring client-facing report that makes the law firm's monthly counsel work visible through reviewed work records, risk movement,整改 progress, and next-month priorities.

## ADDED Requirements

### Requirement: Monthly report draft generation
The system SHALL generate a monthly report draft for a client workspace using service records, published risks, closed tasks, overdue tasks, upcoming expirations, and lawyer-entered notes.

#### Scenario: Generate monthly report draft
- **WHEN** a lawyer requests a report for a selected client and month
- **THEN** the system creates an internal draft containing service summary, risk changes,整改 progress, upcoming reminders, and next-month priorities

### Requirement: Manual service work records
The system SHALL allow lawyers to record service work that may not come from uploaded files, including calls, meetings, policy interpretation, contract negotiation support, and ad hoc consultations.

#### Scenario: Add service record
- **WHEN** a lawyer adds a service work record with date, type, summary, and client workspace
- **THEN** the system includes that record in monthly report source data

### Requirement: Lawyer-reviewed report release
The system SHALL require lawyer review before a monthly report is released to the client or exported.

#### Scenario: Release reviewed report
- **WHEN** a lawyer confirms a monthly report draft
- **THEN** the system marks the report reviewed and allows client access or export

### Requirement: Report export
The system SHALL support exporting a reviewed monthly report in a portable document format.

#### Scenario: Export report
- **WHEN** a lawyer exports a reviewed monthly report
- **THEN** the system produces a file containing the confirmed report content for that client and month
