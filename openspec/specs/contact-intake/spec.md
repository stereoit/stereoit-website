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
The `#contact` intake form SHALL present open-ended `Get in Touch` copy and collect Full Name (required text input), Email Address (required email input), and an optional Message / Project Context textarea, preventing submission when Full Name or Email Address is missing or invalid.

#### Scenario: Submitting with missing required fields
- **WHEN** a visitor attempts to submit the intake form with an empty Full Name or empty/invalid Email Address
- **THEN** the browser prevents form submission and the confirmation view is not shown.

### Requirement: Slack-backed form submission and feedback
Upon valid submission via the `Get in Touch` submit button, the `#contact` intake form SHALL send a `POST /api/contact` JSON request containing `name`, `email`, `description`, and the honeypot value. While the request is in flight, submission SHALL be disabled. On a successful response, the form SHALL clear its fields and display `Message Received` with a `Send Another Message` reset button.

#### Scenario: Successful form delivery to Slack
- **WHEN** a visitor submits valid `name` and `email` values and `POST /api/contact` returns HTTP 200
- **THEN** the form clears its input values and transitions to the `Message Received` confirmation view with a `Send Another Message` button.

#### Scenario: Submission in flight
- **WHEN** a visitor submits the intake form and the `POST /api/contact` request has not yet completed
- **THEN** the submit button is disabled to prevent duplicate submissions.

#### Scenario: Resetting after confirmation
- **WHEN** a visitor clicks `Send Another Message` on the confirmation view
- **THEN** the intake form is displayed again with empty input fields ready for a new entry.

### Requirement: Form submission error handling
When `POST /api/contact` returns a non-OK status or fails due to a network error, the `#contact` intake form SHALL NOT transition to `Message Received`. It SHALL display an inline error message (using general contact wording rather than blueprint wording) and preserve the visitor's entered values so they can retry.

#### Scenario: Server or network failure during submission
- **WHEN** a visitor submits the form and `POST /api/contact` returns HTTP 4xx/5xx or rejects
- **THEN** the form remains visible with the entered `name`, `email`, and `description` intact, displays an inline error message, and re-enables the submit button.

### Requirement: Contact endpoint validation and Slack forwarding
The `POST /api/contact` endpoint SHALL validate that `name` is a non-empty string and `email` is a valid email format, enforce reasonable maximum field lengths, and forward valid submissions to the configured `SLACK_WEBHOOK_URL` secret using general contact inquiry wording (`New Contact Inquiry`). If the webhook secret is missing or Slack returns a non-OK response, the endpoint SHALL return a 5xx error without exposing the webhook URL or internal secrets.

#### Scenario: Missing or invalid input payload
- **WHEN** a client sends `POST /api/contact` with invalid JSON, an empty `name`, or a missing/invalid `email`
- **THEN** the endpoint responds with HTTP 400 and does not call Slack.

#### Scenario: Honeypot field filled by automated bot
- **WHEN** a client sends `POST /api/contact` with a non-empty honeypot field
- **THEN** the endpoint responds with HTTP 200 and does not call Slack.

#### Scenario: Valid submission forwarded to Slack
- **WHEN** a client sends `POST /api/contact` with valid `name`, `email`, optional `description`, and an empty honeypot field
- **THEN** the endpoint posts a formatted `New Contact Inquiry` message to `SLACK_WEBHOOK_URL` and responds with HTTP 200.

#### Scenario: Missing Slack secret or upstream Slack error
- **WHEN** `SLACK_WEBHOOK_URL` is unset or the Slack webhook returns a non-OK status
- **THEN** the endpoint responds with HTTP 500 or 502 and includes no secret values in the response body.
