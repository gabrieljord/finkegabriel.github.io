import { error } from '@sveltejs/kit';
import { getAllWork, loadWorkBySlug } from '$lib/content';

export const prerender = true;

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return getAllWork().map((item) => ({ slug: item.slug }));
}

/** @type {import('./$types').PageLoad} */
export async function load({ params }) {
	const entry = await loadWorkBySlug(params.slug);
	if (!entry) {
		error(404, 'Case study not found');
	}
	return {
		meta: entry.meta,
		component: entry.component
	};
}
