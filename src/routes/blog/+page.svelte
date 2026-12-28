<script>
	import BlogCard from '$lib/components/BlogCard.svelte';
	import { publishedPosts } from '$lib/posts/index.js';

	const posts = [...publishedPosts].reverse();
</script>

<svelte:head>
	<title>Blog | Gabe Finke</title>
</svelte:head>

<section class="blog-list">
	<h1>Blog</h1>
	<div class="cards">
		{#each posts as post (post.slug)}
			<BlogCard
				url={post.url}
				isDisabled={post.isDisabled}
				title={post.title}
				date={post.date}
				coverPhoto={post.coverPhoto}
				status={post.status}
			/>
		{/each}
	</div>
</section>

<style>
	.blog-list {
		max-width: 720px;
		margin: 0 auto;
	}
	h1 {
		margin: 0 0 1.25rem;
		font-size: 1.4rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.cards {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}
</style>
