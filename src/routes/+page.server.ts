import { getAllNotes, getPinnedFlagship } from '$lib/content';
import { getTrendingProject } from '$lib/server/trending';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ platform }) => {
	const pinned = getPinnedFlagship();
	const trending = await getTrendingProject(platform?.env?.DB);
	const recentNotes = getAllNotes().slice(0, 4);

	return {
		pinned,
		trending,
		recentNotes
	};
};
