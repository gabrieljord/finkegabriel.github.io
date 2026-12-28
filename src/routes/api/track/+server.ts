import { getAllowedSlugs } from '$lib/content';
import type { RequestHandler } from './$types';

/**
 * Hardcoded server-side intent weights.
 * Never accept point values from the client.
 */
const EVENT_WEIGHTS: Record<string, number> = {
	pageview: 1,
	engaged_read: 3,
	repo_click: 5,
	demo_launch: 8,
	contact_click: 15
};

const BOT_UA_PATTERN =
	/bot|crawler|spider|slurp|mediapartners|facebookexternalhit|bingpreview|lighthouse|headlesschrome|playwright|puppeteer|curl|wget|python-requests|go-http-client|uptime/i;

export const POST: RequestHandler = async ({ request, platform }) => {
	const userAgent = request.headers.get('user-agent') ?? '';
	if (!userAgent || BOT_UA_PATTERN.test(userAgent)) {
		return new Response(null, { status: 204 });
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return new Response('Invalid JSON body', { status: 400 });
	}

	if (!body || typeof body !== 'object') {
		return new Response('Invalid payload', { status: 400 });
	}

	const { slug, eventType } = body as { slug?: unknown; eventType?: unknown };

	if (typeof slug !== 'string' || typeof eventType !== 'string') {
		return new Response('Missing slug or eventType', { status: 400 });
	}

	const points = Object.hasOwn(EVENT_WEIGHTS, eventType) ? EVENT_WEIGHTS[eventType] : undefined;
	if (points === undefined) {
		return new Response('Invalid eventType', { status: 400 });
	}

	const allowedSlugs = getAllowedSlugs();
	if (!allowedSlugs.has(slug)) {
		return new Response('Unknown slug', { status: 400 });
	}

	const db = platform?.env?.DB;
	if (!db) {
		// Graceful no-op in local dev or environments without a D1 binding.
		return new Response(null, { status: 204 });
	}

	const scoreUpsert = db
		.prepare(
			`INSERT INTO project_scores (slug, day, score)
			 VALUES (?, date('now'), ?)
			 ON CONFLICT (slug, day) DO UPDATE SET score = score + excluded.score`
		)
		.bind(slug, points);

	const eventUpsert = db
		.prepare(
			`INSERT INTO project_events (slug, day, event_type, count)
			 VALUES (?, date('now'), ?, 1)
			 ON CONFLICT (slug, day, event_type) DO UPDATE SET count = count + 1`
		)
		.bind(slug, eventType);

	await db.batch([scoreUpsert, eventUpsert]);

	return new Response(null, { status: 204 });
};
