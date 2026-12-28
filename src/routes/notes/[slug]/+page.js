import { error } from '@sveltejs/kit';
import { getAllNotes, loadNoteBySlug } from '$lib/content';

export const prerender = true;

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return getAllNotes().map((item) => ({ slug: item.slug }));
}

/** @type {import('./$types').PageLoad} */
export async function load({ params }) {
	const entry = await loadNoteBySlug(params.slug);
	if (!entry) {
		error(404, 'Note not found');
	}
	return {
		meta: entry.meta,
		component: entry.component
	};
}
