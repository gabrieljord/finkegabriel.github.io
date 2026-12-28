import { getAllNotes } from '$lib/content';

export const prerender = true;

export function load() {
	return {
		notes: getAllNotes()
	};
}
