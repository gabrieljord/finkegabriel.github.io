<script lang="ts">
	import { onMount } from 'svelte';
	import { loadNoteBySlug, type ContentMeta } from '$lib/content';
	import { observeEngagedRead, trackClick, trackEvent } from '$lib/telemetry';

	let { data }: { data: { meta: ContentMeta } } = $props();
	let Article = $state<import('svelte').Component | null>(null);

	$effect(() => {
		let cancelled = false;
		const slug = data.meta.slug;
		void loadNoteBySlug(slug).then((loaded) => {
			if (!cancelled && loaded) {
				Article = loaded.component;
			}
		});
		return () => {
			cancelled = true;
		};
	});

	onMount(() => {
		trackEvent(data.meta.slug, 'pageview');
		return observeEngagedRead(data.meta.slug);
	});
</script>

<svelte:head>
	<title>{data.meta.title} | Gabriel Finke</title>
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
		{#if Article}
			<Article />
		{/if}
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
		max-width: 820px;
		margin: 0 auto;
	}
	.back-link {
		display: inline-block;
		margin-bottom: 1.25rem;
		font-size: 0.82rem;
		color: rgba(255, 255, 255, 0.65);
		text-decoration: none;
	}
	.back-link:hover {
		color: var(--accent-cyan, #33ffb2);
	}
	.note-header {
		padding-bottom: 1.25rem;
		margin-bottom: 1.5rem;
		border-bottom: 1px solid rgba(51, 255, 178, 0.22);
	}
	.date {
		font-size: 0.78rem;
		color: rgba(255, 255, 255, 0.55);
	}
	h1 {
		margin: 0.35rem 0 0.5rem;
		font-size: clamp(1.45rem, 3vw, 1.95rem);
		color: #f3fff9;
	}
	.summary {
		margin: 0 0 0.85rem;
		font-size: 0.92rem;
		color: rgba(255, 255, 255, 0.76);
		line-height: 1.55;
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
		font-size: 0.72rem;
		border: 1px solid rgba(51, 255, 178, 0.22);
		border-radius: 4px;
		color: rgba(255, 255, 255, 0.7);
	}
	.prose {
		font-size: 0.92rem;
		line-height: 1.68;
		color: #e0e0e0;
	}
	.prose :global(h2),
	.prose :global(h3) {
		color: var(--accent-cyan, #33ffb2);
		margin-top: 1.5rem;
	}
	.prose :global(a) {
		color: var(--accent-cyan, #33ffb2);
	}
	.prose :global(img) {
		max-width: 100%;
		height: auto;
		border-radius: 8px;
	}
	.note-footer {
		margin-top: 2.5rem;
		padding-top: 1.25rem;
		border-top: 1px solid rgba(51, 255, 178, 0.2);
		font-size: 0.85rem;
	}
	.note-footer a {
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
	}
	.note-footer a:hover {
		color: var(--neon, #00ff00);
	}
</style>
