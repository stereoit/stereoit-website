import { dev } from '$app/environment';

export type AnalyticsEventMap = {
	cta_get_in_touch_click: { location: 'header' | 'hero' };
	contact_email_click: undefined;
	contact_phone_click: undefined;
	contact_form_submit_success: undefined;
	contact_form_submit_error: { reason: 'http_error' | 'network_error' };
};

export type AnalyticsEventName = keyof AnalyticsEventMap;

declare global {
	interface Window {
		dataLayer?: Array<Record<string, unknown>>;
	}
}

const GTM_SCRIPT_ID = 'stereoit-gtm-script';

function getGtmId(): string {
	const value = import.meta.env.PUBLIC_GTM_ID;
	return typeof value === 'string' ? value.trim() : '';
}

export function initAnalytics(): void {
	if (typeof window === 'undefined' || dev) return;

	const gtmId = getGtmId();
	if (!gtmId) return;

	if (document.getElementById(GTM_SCRIPT_ID)) return;

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({
		'gtm.start': new Date().getTime(),
		event: 'gtm.js'
	});

	const script = document.createElement('script');
	script.id = GTM_SCRIPT_ID;
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
	document.head.appendChild(script);
}

export function trackEvent<E extends AnalyticsEventName>(
	event: E,
	...args: AnalyticsEventMap[E] extends undefined ? [] : [params: AnalyticsEventMap[E]]
): void {
	if (typeof window === 'undefined' || dev) return;

	try {
		if (!Array.isArray(window.dataLayer)) return;
		const params = args[0];
		if (params) {
			window.dataLayer.push({ event, ...params });
		} else {
			window.dataLayer.push({ event });
		}
	} catch {
		// Never block navigation or form submission if analytics is blocked
	}
}
