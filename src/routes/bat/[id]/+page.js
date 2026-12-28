import { error, redirect } from '@sveltejs/kit';

const LEGACY_REDIRECTS = new Map([
	['USDA', '/work/usda-htp'],
	['cyberdeckv1', '/work/cyberdeck-v1'],
	['yaris', '/work/yaris-shelf'],
	['circuitpine', '/notes/circuit-pine'],
	['bag', '/notes/edc-bag'],
	['christmas2024', '/notes/christmas-2024'],
	['telescope', '/notes/telescope-rebuild'],
	['radio', '/notes/offline-radio-mesh'],
	['drone', '/notes/drone'],
	['hackers', '/notes/hackers-in-the-woods'],
	['disclaimer', '/notes/disclaimer'],
	['privacy-policy', '/privacy-policy']
]);

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const target = LEGACY_REDIRECTS.get(params.id);
	if (target) {
		redirect(308, target);
	}
	error(404, 'Post not found');
}
