## Purpose

Ensure AI-assisted outputs remain internal work product until a lawyer reviews, edits, and publishes client-facing conclusions or tasks.

## ADDED Requirements

### Requirement: AI drafts are internal by default
The system SHALL keep AI-generated extraction drafts, risk drafts, and report text private to law firm users until a lawyer explicitly publishes them.

#### Scenario: AI draft created
- **WHEN** AI-assisted processing creates a draft risk or extraction
- **THEN** the system marks it internal and does not show it to client users

### Requirement: Lawyer confirmation before publication
The system SHALL require a lawyer to confirm and publish any AI-assisted risk, extraction, or report section before it becomes client-facing.

#### Scenario: Lawyer publishes edited draft
- **WHEN** a lawyer edits an AI-assisted draft and clicks publish
- **THEN** the system records the published version, publisher, and publication time

### Requirement: Review audit trail
The system SHALL preserve an audit trail of AI draft text, lawyer edits, publication events, and subsequent client responses.

#### Scenario: Published risk is inspected
- **WHEN** an authorized law firm user opens a published risk history
- **THEN** the system shows the AI draft, lawyer-confirmed version, publisher, timestamps, and client整改 submissions

