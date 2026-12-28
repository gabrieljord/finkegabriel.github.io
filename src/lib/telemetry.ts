/**
 * Shared client-side intent-weighted telemetry helper (cookie-free).
 *
 * Uses navigator.sendBeacon so outbound link navigation does not cancel requests.
 * Deduplicates per browser session via sessionStorage using key `tracked:${slug}:${eventType}`.
 */

export const EVENT_TYPES = [
	'pageview',
	'engaged_read',
	'repo_click',
	'demo_launch',
	'contact_click'
] as const;

export type TelemetryEventType = (typeof EVENT_TYPES)[number];

export interface TrackPayload {
	slug: string;
	eventType: TelemetryEventType;
}

const TRACK_ENDPOINT = '/api/track';

function isAlreadyTracked(key: string): boolean {
	try {
		return sessionStorage.getItem(key) === '1';
	} catch {
		return false;
	}
}

function markTracked(key: string): void {
	try {
		sessionStorage.setItem(key, '1');
	} catch {
		// Ignore storage quota or privacy-mode errors.
	}
}

/**
 * Send a deduplicated telemetry event via navigator.sendBeacon.
 */
export function trackEvent(slug: string, eventType: TelemetryEventType): boolean {
	if (typeof window === 'undefined' || !slug) return false;

	const key = `tracked:${slug}:${eventType}`;
	if (isAlreadyTracked(key)) return false;

	const payload = JSON.stringify({ slug, eventType });
	let sent = false;

	try {
		if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
			const blob = new Blob([payload], { type: 'application/json' });
			sent = navigator.sendBeacon(TRACK_ENDPOINT, blob);
		}
		if (!sent && typeof fetch === 'function') {
			void fetch(TRACK_ENDPOINT, {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: payload,
				keepalive: true
			});
			sent = true;
		}
	} catch {
		return false;
	}

	if (sent) {
		markTracked(key);
	}
	return sent;
}

/**
 * Svelte action to track clicks on outbound links, demos, repos, and contact CTAs.
 * Usage: `<a href={repoUrl} use:trackClick={{ slug, eventType: 'repo_click' }}>Repo</a>`
 */
export function trackClick(node: HTMLElement, initial: TrackPayload) {
	let current = initial;

	const handleClick = () => {
		if (current?.slug && current?.eventType) {
			trackEvent(current.slug, current.eventType);
		}
	};

	const handleAuxClick = (event: MouseEvent) => {
		// Middle-click opens link in a new tab.
		if (event.button === 1 && current?.slug && current?.eventType) {
			trackEvent(current.slug, current.eventType);
		}
	};

	node.addEventListener('click', handleClick);
	node.addEventListener('auxclick', handleAuxClick);

	return {
		update(next: TrackPayload) {
			current = next;
		},
		destroy() {
			node.removeEventListener('click', handleClick);
			node.removeEventListener('auxclick', handleAuxClick);
		}
	};
}

/**
 * Track `engaged_read` once the visitor has spent >= 60s visibly on the page
 * AND reached >= 70% scroll depth. Returns a cleanup function.
 */
export function observeEngagedRead(
	slug: string,
	options: { minMs?: number; minScrollRatio?: number } = {}
): () => void {
	if (typeof window === 'undefined' || typeof document === 'undefined' || !slug) {
		return () => {};
	}

	const minMs = options.minMs ?? 60_000;
	const minScrollRatio = options.minScrollRatio ?? 0.7;

	let elapsedMs = 0;
	let visibleSince: number | null = document.visibilityState === 'visible' ? Date.now() : null;
	let timeMet = false;
	let scrollMet = false;
	let completed = false;
	let timer: ReturnType<typeof setTimeout> | null = null;

	const checkComplete = () => {
		if (completed) return;
		if (timeMet && scrollMet) {
			completed = true;
			trackEvent(slug, 'engaged_read');
			cleanup();
		}
	};

	const computeScrollRatio = (): number => {
		const doc = document.documentElement;
		const scrollHeight = Math.max(doc.scrollHeight, document.body?.scrollHeight ?? 0);
		if (scrollHeight <= window.innerHeight) return 1;
		return (window.scrollY + window.innerHeight) / scrollHeight;
	};

	const handleScroll = () => {
		if (scrollMet) return;
		if (computeScrollRatio() >= minScrollRatio) {
			scrollMet = true;
			checkComplete();
		}
	};

	const scheduleTimer = () => {
		if (timer) clearTimeout(timer);
		if (timeMet || completed) return;
		const remaining = Math.max(0, minMs - elapsedMs);
		timer = setTimeout(() => {
			timeMet = true;
			checkComplete();
		}, remaining);
	};

	const handleVisibilityChange = () => {
		if (completed || timeMet) return;
		if (document.visibilityState === 'visible') {
			visibleSince = Date.now();
			scheduleTimer();
		} else if (visibleSince !== null) {
			elapsedMs += Date.now() - visibleSince;
			visibleSince = null;
			if (timer) {
				clearTimeout(timer);
				timer = null;
			}
		}
	};

	const cleanup = () => {
		if (timer) {
			clearTimeout(timer);
			timer = null;
		}
		window.removeEventListener('scroll', handleScroll);
		document.removeEventListener('visibilitychange', handleVisibilityChange);
	};

	window.addEventListener('scroll', handleScroll, { passive: true });
	document.addEventListener('visibilitychange', handleVisibilityChange);

	handleScroll();
	if (visibleSince !== null) {
		scheduleTimer();
	}

	return cleanup;
}
