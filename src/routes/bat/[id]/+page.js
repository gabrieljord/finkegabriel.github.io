import { error } from '@sveltejs/kit';
import { allPosts, getPostBySlug } from '$lib/posts/index.js';

/** @type {import('./$types').EntryGenerator} */
export function entries() {
	return allPosts.filter((post) => post.url.startsWith('/bat/')).map((post) => ({ id: post.slug }));
}

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	const post = getPostBySlug(params.id);
	if (!post || !post.url.startsWith('/bat/')) {
		error(404, 'Post not found');
	}
	return { id: params.id };
}
