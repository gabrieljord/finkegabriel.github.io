<script lang="ts">
	import { onMount } from 'svelte';
	import type { ContentMeta } from '$lib/content';
	import { observeEngagedRead, trackClick, trackEvent } from '$lib/telemetry';

	let { data }: { data: { meta: ContentMeta; component: import('svelte').Component } } = $props();
	const Article = $derived(data.component);

	onMount(() => {
		trackEvent(data.meta.slug, 'pageview');
		return observeEngagedRead(data.meta.slug);
	});
</script>

<svelte:head>
	<title>{data.meta.title} | Gabriel Jordan</title>
	<meta name="description" content={data.meta.summary} />
</svelte:head>

<article class="note-article">
	<a href="/notes" class="back-link">← All notes</a>

	<header class="note-header">
		<span class="date">{data.meta.date}</span>
		<h1>{data.meta.title}</h1>
		<p class="summary">{data.meta.summary}</p>
		{#if data.meta.tags.length > 0}
			<ul class="tags">
				{#each data.meta.tags as tag (tag)}
					<li>{tag}</li>
				{/each}
			</ul>
		{/if}
	</header>

	<div class="prose">
		<Article />
	</div>

	<footer class="note-footer">
		<a
			href={`/about?ref=${encodeURIComponent(data.meta.slug)}`}
			use:trackClick={{ slug: data.meta.slug, eventType: 'contact_click' }}
		>
			Questions or feedback? Reach out →
		</a>
	</footer>
</article>

<style>
	.note-article {
		max-width: 72ch;
		margin: 0 auto;
	}
	.back-link {
		display: inline-block;
		margin-bottom: 1.5rem;
		font-size: 0.86rem;
		color: var(--text-subtle);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.back-link:hover {
		color: var(--accent);
	}
	.note-header {
		padding-bottom: 1.5rem;
		margin-bottom: 1.75rem;
		border-bottom: 1px solid var(--border);
	}
	.date {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--text-subtle);
	}
	h1 {
		margin: 0.45rem 0 0.65rem;
		font-size: clamp(1.65rem, 3vw, 2.05rem);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.02em;
		color: var(--text-strong);
	}
	.summary {
		margin: 0 0 1rem;
		font-size: 1rem;
		color: var(--text-muted);
		line-height: 1.6;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.tags li {
		padding: 0.14rem 0.48rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border);
		border-radius: 4px;
		color: var(--text-subtle);
	}
	.prose {
		font-size: 1rem;
		line-height: 1.75;
		color: var(--text);
	}
	.prose :global(p) {
		margin: 0 0 1.15rem;
	}
	.prose :global(h2),
	.prose :global(h3) {
		color: var(--text-strong);
		margin-top: 1.75rem;
	}
	.prose :global(a) {
		color: var(--accent);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.prose :global(a:hover) {
		color: var(--accent-hover);
	}
	.prose :global(img) {
		max-width: 100%;
		height: auto;
		border-radius: 8px;
		border: 1px solid var(--border);
	}
	.note-footer {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--border);
		font-size: 0.9rem;
	}
	.note-footer a {
		color: var(--accent);
		text-decoration: none;
	}
	.note-footer a:hover {
		color: var(--accent-hover);
	}
</style>
