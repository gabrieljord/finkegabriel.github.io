<script>
	import { getPostBySlug } from '$lib/posts/index.js';

	let { data } = $props();
	let post = $derived(getPostBySlug(data.id));
</script>

<svelte:head>
	<title>{post ? `${post.title} | Gabe Finke` : 'Post | Gabe Finke'}</title>
</svelte:head>

{#if post}
	{@const PostComponent = post.component}
	<PostComponent />
{/if}
