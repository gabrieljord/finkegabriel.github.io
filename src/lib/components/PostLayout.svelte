<script>
	import Markdown from './Markdown.svelte';

	/**
	 * @type {{
	 *   title: string;
	 *   posts?: string[];
	 *   children?: import('svelte').Snippet;
	 * }}
	 */
	let { title, posts = [], children } = $props();
</script>

<article class="post-container">
	<header class="post-header">
		<h1>{title}</h1>
		<hr />
	</header>

	{#each posts as post, index (index)}
		<Markdown content={post} />
	{/each}

	{#if children}
		<div class="post-body">
			{@render children()}
		</div>
	{/if}
</article>

<style>
	.post-container {
		max-width: 820px;
		margin: 0 auto;
		padding: 0.5rem 0.25rem 2rem;
	}
	.post-header h1 {
		margin: 0 0 0.5rem;
		font-size: 1.5rem;
		color: var(--text-strong);
	}
	hr {
		border: 0;
		border-top: 1px solid var(--border);
		margin: 0 0 1.25rem;
	}
	.post-body {
		font-size: 1rem;
		line-height: 1.75;
		color: var(--text);
	}
	.post-body :global(a) {
		color: var(--accent);
	}
	.post-body :global(a:hover) {
		color: var(--accent-hover);
	}
	.post-body :global(h2),
	.post-body :global(h3),
	.post-body :global(h4) {
		color: var(--text-strong);
		margin-top: 1.5rem;
	}
	.post-body :global(b),
	.post-body :global(strong) {
		color: var(--text-strong);
	}
	.post-body :global(img) {
		max-width: 100%;
		height: auto;
		border-radius: 10px;
	}
</style>
