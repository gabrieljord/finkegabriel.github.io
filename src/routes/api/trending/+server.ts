import { json } from '@sveltejs/kit';
import { getTrendingProject } from '$lib/server/trending';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ platform, setHeaders }) => {
	const trending = await getTrendingProject(platform?.env?.DB);

	setHeaders({
		'cache-control': 'public, s-maxage=900'
	});

	return json({
		slug: trending.slug,
		weightedScore: trending.weightedScore,
		source: trending.source,
		project: trending.project
	});
};
