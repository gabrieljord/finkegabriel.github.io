<script lang="ts">
	import { onMount } from 'svelte';
	import { loadWorkBySlug, type ContentMeta } from '$lib/content';
	import { observeEngagedRead, trackClick, trackEvent } from '$lib/telemetry';
	import CaseStudyArtifacts from '$lib/components/CaseStudyArtifacts.svelte';
	import ModelEmbed from '$lib/components/ModelEmbed.svelte';

	let { data }: { data: { meta: ContentMeta } } = $props();
	let Article = $state<import('svelte').Component | null>(null);

	$effect(() => {
		let cancelled = false;
		const slug = data.meta.slug;
		void loadWorkBySlug(slug).then((loaded) => {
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

<article class="case-study">
	<a href="/work" class="back-link">← All work</a>

	<header class="cs-header">
		<div class="meta-row">
			<span class="date">{data.meta.date}</span>
			{#if data.meta.pinned}
				<span class="badge">Pinned flagship</span>
			{/if}
		</div>
		<h1>{data.meta.title}</h1>
		<p class="summary">{data.meta.summary}</p>
		{#if data.meta.demoUrl}
			<a
				href={data.meta.demoUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="primary-cta"
				use:trackClick={{ slug: data.meta.slug, eventType: 'demo_launch' }}
			>
				Launch Live Demo →
			</a>
		{/if}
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

	{#if data.meta.glbUrl}
		<ModelEmbed src={data.meta.glbUrl} title={data.meta.title} />
	{/if}

	<CaseStudyArtifacts project={data.meta} />
</article>

<style>
	.case-study {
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
	.cs-header {
		padding-bottom: 1.5rem;
		margin-bottom: 1.75rem;
		border-bottom: 1px solid rgba(51, 255, 178, 0.25);
	}
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.5rem;
	}
	.date {
		font-size: 0.78rem;
		color: rgba(255, 255, 255, 0.55);
	}
	.badge {
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 600;
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	h1 {
		margin: 0 0 0.65rem;
		font-size: clamp(1.5rem, 3.5vw, 2.1rem);
		color: #f3fff9;
	}
	.summary {
		margin: 0 0 1rem;
		font-size: 0.96rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.78);
	}
	.primary-cta {
		display: inline-block;
		margin-bottom: 1rem;
		padding: 0.55rem 1.05rem;
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
		font-weight: 600;
		font-size: 0.85rem;
		border-radius: 4px;
		text-decoration: none;
	}
	.primary-cta:hover {
		background: var(--accent-cyan-light, #66ffb2);
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.tags li {
		padding: 0.15rem 0.5rem;
		font-size: 0.72rem;
		border: 1px solid rgba(51, 255, 178, 0.25);
		border-radius: 4px;
		color: rgba(255, 255, 255, 0.72);
	}
	.prose {
		font-size: 0.93rem;
		line-height: 1.7;
		color: #e0e0e0;
	}
	.prose :global(h2) {
		margin: 2rem 0 0.65rem;
		font-size: 1.2rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.prose :global(h3) {
		margin: 1.4rem 0 0.5rem;
		font-size: 1rem;
		color: var(--accent-cyan-light, #66ffb2);
	}
	.prose :global(a) {
		color: var(--accent-cyan, #33ffb2);
	}
	.prose :global(a:hover) {
		color: var(--neon, #00ff00);
	}
	.prose :global(code) {
		background: rgba(51, 255, 178, 0.12);
		padding: 0.1rem 0.35rem;
		border-radius: 3px;
		font-size: 0.86em;
	}
	.prose :global(.inline-media) {
		margin: 1.5rem auto;
		text-align: center;
	}
	.prose :global(.inline-media img) {
		max-width: 100%;
		height: auto;
		border-radius: 12px;
		border: 1px solid rgba(51, 255, 178, 0.25);
	}
	.prose :global(.inline-media figcaption) {
		margin-top: 0.45rem;
		font-size: 0.78rem;
		color: rgba(255, 255, 255, 0.58);
	}
</style>
