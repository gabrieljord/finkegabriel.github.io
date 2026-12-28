<script lang="ts">
	import { onMount } from 'svelte';
	import type { ContentMeta } from '$lib/content';
	import { observeEngagedRead, trackClick, trackEvent } from '$lib/telemetry';
	import CaseStudyArtifacts from '$lib/components/CaseStudyArtifacts.svelte';
	import ModelEmbed from '$lib/components/ModelEmbed.svelte';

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
		<Article />
	</div>

	{#if data.meta.glbUrl}
		<ModelEmbed src={data.meta.glbUrl} title={data.meta.title} />
	{/if}

	<CaseStudyArtifacts project={data.meta} />
</article>

<style>
	.case-study {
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
	.cs-header {
		padding-bottom: 1.75rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border);
	}
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.65rem;
	}
	.date {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--text-subtle);
	}
	.badge {
		padding: 0.18rem 0.6rem;
		border-radius: 999px;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 500;
		background: var(--accent);
		color: var(--accent-ink);
	}
	h1 {
		margin: 0 0 0.75rem;
		font-size: clamp(1.75rem, 3.5vw, 2.25rem);
		font-weight: 600;
		line-height: 1.2;
		letter-spacing: -0.025em;
		color: var(--text-strong);
	}
	.summary {
		margin: 0 0 1.2rem;
		font-size: 1.04rem;
		line-height: 1.65;
		color: var(--text-muted);
	}
	.primary-cta {
		display: inline-block;
		margin-bottom: 1.15rem;
		padding: 0.58rem 1.1rem;
		background: var(--accent);
		color: var(--accent-ink);
		font-weight: 600;
		font-size: 0.88rem;
		border-radius: 6px;
		text-decoration: none;
		transition: background-color 0.15s ease;
	}
	.primary-cta:hover {
		background: var(--accent-hover);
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
		padding: 0.16rem 0.5rem;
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
	.prose :global(h2) {
		margin: 2.4rem 0 0.8rem;
		font-size: 1.3rem;
		font-weight: 600;
		letter-spacing: -0.015em;
		color: var(--text-strong);
	}
	.prose :global(h3) {
		margin: 1.75rem 0 0.6rem;
		font-size: 1.06rem;
		font-weight: 600;
		color: var(--text-strong);
	}
	.prose :global(ul),
	.prose :global(ol) {
		padding-left: 1.35rem;
		margin: 0 0 1.2rem;
	}
	.prose :global(li) {
		margin-bottom: 0.4rem;
	}
	.prose :global(a) {
		color: var(--accent);
		text-decoration-thickness: 1px;
		text-underline-offset: 3px;
	}
	.prose :global(a:hover) {
		color: var(--accent-hover);
	}
	.prose :global(code) {
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid var(--border);
		padding: 0.12rem 0.38rem;
		border-radius: 4px;
		font-size: 0.86em;
		color: var(--text-strong);
	}
	.prose :global(.inline-media) {
		margin: 1.75rem auto;
		text-align: center;
	}
	.prose :global(.inline-media img) {
		max-width: 100%;
		height: auto;
		border-radius: 10px;
		border: 1px solid var(--border);
	}
	.prose :global(.inline-media figcaption) {
		margin-top: 0.55rem;
		font-size: 0.82rem;
		color: var(--text-subtle);
	}
</style>
