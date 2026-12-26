# contact-intake Specification

## Purpose

Defines direct contact links and the client-side Blueprints intake form in the `#contact` section of the landing page, including input validation, submission confirmation, and reset behavior.

## Requirements

### Requirement: Direct contact channels
The `#contact` section SHALL provide direct clickable links for email (`mailto:info@stereoit.com`) and telephone (`tel:+420776763478`).

#### Scenario: Visitor activates direct contact link
- **WHEN** a visitor clicks the displayed email address or phone number in `#contact`
- **THEN** the browser invokes the corresponding `mailto:info@stereoit.com` or `tel:+420776763478` link target.

### Requirement: Blueprints intake form validation
The `#contact` intake form SHALL collect Full Name (required text input), Email Address (required email input), and System Description (optional textarea), preventing submission when Full Name or Email Address is missing or invalid.

#### Scenario: Submitting with missing required fields
- **WHEN** a visitor attempts to submit the intake form with an empty Full Name or empty/invalid Email Address
- **THEN** the browser prevents form submission and the confirmation view is not shown.

### Requirement: Client-side submission confirmation and reset
Upon valid submission, the intake form SHALL transition to a `Blueprint Received` confirmation view entirely on the client side without issuing a network request, and SHALL provide a `Submit Another Blueprint` button to return to the form.

#### Scenario: Successful form submission
- **WHEN** a visitor enters a valid Full Name and Email Address and submits the form
- **THEN** the form is replaced by the `Blueprint Received` confirmation state with a reset control.

#### Scenario: Resetting after confirmation
- **WHEN** a visitor clicks `Submit Another Blueprint` on the confirmation view
- **THEN** the intake form is displayed again so another entry can be submitted.
