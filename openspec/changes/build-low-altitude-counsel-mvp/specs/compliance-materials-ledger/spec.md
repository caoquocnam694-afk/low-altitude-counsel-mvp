## Purpose

Track the legal counsel materials that support ongoing low-altitude enterprise compliance work, including uploaded files, extracted fields, review status, and expiration reminders.

## ADDED Requirements

### Requirement: Material upload and classification
The system SHALL allow authorized users to upload counsel materials and classify each material as contract, enterprise permit, personnel certificate, insurance policy, project document, or other.

#### Scenario: Upload classified material
- **WHEN** an authorized user uploads a supported file and selects a material category
- **THEN** the system stores the file, records its category, uploader, upload time, and workspace association

#### Scenario: Upload without classification
- **WHEN** an authorized user uploads a file without selecting a material category
- **THEN** the system requires classification before the material can enter review

### Requirement: Key field extraction draft
The system SHALL support AI-assisted extraction drafts for uploaded materials, including key dates, parties, certificate holders, coverage limits, scope, and other category-relevant fields.

#### Scenario: Extraction draft generated
- **WHEN** a supported material is submitted for AI-assisted extraction
- **THEN** the system creates an internal extraction draft and marks it as pending lawyer review

### Requirement: Expiration tracking
The system SHALL track expiration dates for certificates, insurance policies, and other time-bound materials when the date is entered manually or confirmed from an extraction draft.

#### Scenario: Upcoming expiration
- **WHEN** a material has an expiration date within the configured warning window
- **THEN** the system surfaces the item in the workspace expiration reminders

### Requirement: Sensitive material warning
The system SHALL warn users not to upload state secrets, sensitive geographic information, military-sensitive materials, or other prohibited materials before file submission.

#### Scenario: User starts upload
- **WHEN** a user opens the upload flow
- **THEN** the system displays a clear sensitive-material warning before accepting files

