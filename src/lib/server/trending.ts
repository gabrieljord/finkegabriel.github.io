import { getAllWork, getPinnedFlagship, getLatestNonPinnedWork, type ContentMeta } from '$lib/content';

export interface TrendingResult {
	slug: string | null;
	weightedScore: number;
	source: 'd1' | 'fallback' | 'none';
	project: ContentMeta | null;
}

/**
 * Minimal D1 structural type so server utilities type-check cleanly
 * even before Cloudflare Workers globals are generated.
 */
export interface D1Like {
	prepare(query: string): {
		bind(...values: unknown[]): {
			all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
			run(): Promise<unknown>;
		};
	};
	batch(statements: unknown[]): Promise<unknown[]>;
}

/**
 * Query rolling 14-day intent-weighted scores with time decay:
 * - Days 0–6 (inclusive): 1.0x
 * - Days 7–13 (inclusive): 0.5x
 * Always excludes the pinned flagship slug so the Dual Showcase never duplicates.
 */
export async function getTrendingProject(db: D1Like | undefined): Promise<TrendingResult> {
	const pinned = getPinnedFlagship();
	const pinnedSlug = pinned?.slug ?? '';
	const workBySlug = new Map(getAllWork().map((item) => [item.slug, item]));

	if (db) {
		try {
			const result = await db
				.prepare(
					`SELECT
						slug,
						SUM(
							CASE
								WHEN julianday(date('now')) - julianday(day) < 7 THEN score * 1.0
								ELSE score * 0.5
							END
						) AS weighted_score
					FROM project_scores
					WHERE day >= date('now', '-13 days')
						AND slug != ?
					GROUP BY slug
					ORDER BY weighted_score DESC, slug ASC`
				)
				.bind(pinnedSlug)
				.all<{ slug: string; weighted_score: number }>();

			for (const row of result.results ?? []) {
				const project = workBySlug.get(row.slug);
				if (project && row.weighted_score > 0) {
					return {
						slug: project.slug,
						weightedScore: Number(row.weighted_score),
						source: 'd1',
						project
					};
				}
			}
		} catch (err) {
			console.error('Failed to query D1 trending scores:', err);
		}
	}

	const fallback = getLatestNonPinnedWork(pinnedSlug);
	if (fallback) {
		return {
			slug: fallback.slug,
			weightedScore: 0,
			source: 'fallback',
			project: fallback
		};
	}

	return {
		slug: null,
		weightedScore: 0,
		source: 'none',
		project: null
	};
}
