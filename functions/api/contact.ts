interface Env {
	SLACK_WEBHOOK_URL?: string;
}

interface PagesFunctionContext {
	request: Request;
	env: Env;
}

const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 320;
const MAX_DESCRIPTION_LENGTH = 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'content-type': 'application/json; charset=utf-8'
		}
	});
}

function escapeSlackMrkdwn(value: string): string {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function readStringField(payload: Record<string, unknown>, key: string): string | null {
	const value = payload[key];
	if (value === undefined || value === null) {
		return '';
	}
	if (typeof value !== 'string') {
		return null;
	}
	return value.trim();
}

export async function onRequestPost({ request, env }: PagesFunctionContext): Promise<Response> {
	let rawBody: unknown;
	try {
		rawBody = await request.json();
	} catch {
		return jsonResponse({ error: 'Invalid JSON payload.' }, 400);
	}

	if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
		return jsonResponse({ error: 'Invalid request body.' }, 400);
	}

	const payload = rawBody as Record<string, unknown>;

	const honeypot = readStringField(payload, 'website');
	if (honeypot === null) {
		return jsonResponse({ error: 'Invalid request body.' }, 400);
	}
	if (honeypot.length > 0) {
		return jsonResponse({ ok: true }, 200);
	}

	const name = readStringField(payload, 'name');
	const email = readStringField(payload, 'email');
	const description = readStringField(payload, 'description');

	if (name === null || email === null || description === null) {
		return jsonResponse({ error: 'Form fields must be strings.' }, 400);
	}

	if (name.length === 0 || name.length > MAX_NAME_LENGTH) {
		return jsonResponse({ error: 'Please provide a valid name.' }, 400);
	}

	if (email.length === 0 || email.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(email)) {
		return jsonResponse({ error: 'Please provide a valid email address.' }, 400);
	}

	if (description.length > MAX_DESCRIPTION_LENGTH) {
		return jsonResponse({ error: 'Description is too long.' }, 400);
	}

	const webhookUrl = env.SLACK_WEBHOOK_URL?.trim();
	if (!webhookUrl) {
		return jsonResponse({ error: 'Contact service is not configured.' }, 500);
	}

	const safeName = escapeSlackMrkdwn(name);
	const safeEmail = escapeSlackMrkdwn(email);
	const safeDescription = description
		? escapeSlackMrkdwn(description)
		: '_No description provided._';

	const slackPayload = {
		text: `New blueprint inquiry from ${name} (${email})`,
		blocks: [
			{
				type: 'header',
				text: {
					type: 'plain_text',
					text: 'New Blueprint Inquiry'
				}
			},
			{
				type: 'section',
				fields: [
					{
						type: 'mrkdwn',
						text: `*Name:*\n${safeName}`
					},
					{
						type: 'mrkdwn',
						text: `*Email:*\n${safeEmail}`
					}
				]
			},
			{
				type: 'section',
				text: {
					type: 'mrkdwn',
					text: `*Description:*\n${safeDescription}`
				}
			}
		]
	};

	try {
		const slackResponse = await fetch(webhookUrl, {
			method: 'POST',
			headers: {
				'content-type': 'application/json'
			},
			body: JSON.stringify(slackPayload)
		});

		if (!slackResponse.ok) {
			return jsonResponse({ error: 'Failed to deliver message.' }, 502);
		}
	} catch {
		return jsonResponse({ error: 'Failed to deliver message.' }, 502);
	}

	return jsonResponse({ ok: true }, 200);
}
