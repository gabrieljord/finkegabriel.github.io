import { getAllWork } from '$lib/content';

export const prerender = true;

export function load() {
	return {
		work: getAllWork()
	};
}
