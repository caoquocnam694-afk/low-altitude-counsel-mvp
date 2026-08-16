## Purpose

Provide a focused workspace for each retained low-altitude enterprise client so the law firm can present counsel service status, client context, and current compliance posture in one place.

## ADDED Requirements

### Requirement: Client workspace profile
The system SHALL maintain a profile for each client workspace including enterprise name, business scenarios, key contacts, assigned lawyers, service period, and workspace status.

#### Scenario: Create client workspace
- **WHEN** a lawyer creates a new client workspace with required profile fields
- **THEN** the system stores the workspace and makes it visible to authorized law firm users

#### Scenario: Missing required client fields
- **WHEN** a lawyer attempts to create a client workspace without enterprise name or assigned lawyer
- **THEN** the system rejects the save and identifies the missing fields

### Requirement: Client-facing counsel overview
The system SHALL show authorized client users a counsel overview with current risk counts, overdue整改 tasks, upcoming certificate or insurance expirations, and recent lawyer service records.

#### Scenario: Client opens overview
- **WHEN** an authorized client user opens the workspace overview
- **THEN** the system displays only published lawyer-reviewed information for that client

### Requirement: Workspace access isolation
The system SHALL restrict each client workspace so client users can access only their own enterprise data and law firm users can access only assigned or administrator-authorized workspaces.

#### Scenario: Client attempts cross-workspace access
- **WHEN** a client user requests another client's workspace
- **THEN** the system denies access and does not disclose that workspace's content

