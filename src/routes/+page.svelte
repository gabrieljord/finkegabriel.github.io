<script lang="ts">
	import WireframeGlobe from '$lib/components/WireframeGlobe.svelte';
	import { trackClick } from '$lib/telemetry';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Gabriel Finke — Spatial Software, Edge Systems &amp; Hardware</title>
</svelte:head>

<section class="hero">
	<div class="hero-copy">
		<p class="eyebrow">Spatial software · Distributed &amp; edge systems · Functional hardware</p>
		<h1>Gabriel Finke</h1>
		<p class="bio">
			Independent systems builder with 9+ years across energy, water utilities, fiber telecom, and
			production software. I design geospatial platforms, resilient edge workflows, and practical
			field hardware that turn messy operational data into reliable decisions.
		</p>
	</div>
	<div class="hero-visual">
		<WireframeGlobe size={160} />
	</div>
</section>

<section class="showcase" aria-label="Featured work">
	<div class="showcase-grid">
		{#if data.pinned}
			<article class="showcase-card flagship">
				<div class="card-top">
					<span class="badge">Pinned flagship</span>
					<span class="date">{data.pinned.date}</span>
				</div>
				<h2>
					<a href={`/work/${data.pinned.slug}`}>{data.pinned.title}</a>
				</h2>
				<p class="summary">{data.pinned.summary}</p>
				{#if data.pinned.tags.length > 0}
					<ul class="tags">
						{#each data.pinned.tags as tag (tag)}
							<li>{tag}</li>
						{/each}
					</ul>
				{/if}
				<div class="card-actions">
					<a href={`/work/${data.pinned.slug}`} class="btn primary">Read case study</a>
					{#if data.pinned.demoUrl}
						<a
							href={data.pinned.demoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="btn"
							use:trackClick={{ slug: data.pinned.slug, eventType: 'demo_launch' }}
						>
							Live Demo
						</a>
					{/if}
				</div>
			</article>
		{/if}

		{#if data.trending.project}
			{@const trending = data.trending.project}
			<article class="showcase-card trending">
				<div class="card-top">
					<span class="badge subtle">
						{data.trending.source === 'd1' ? 'Trending this week' : 'Latest case study'}
					</span>
					<span class="date">{trending.date}</span>
				</div>
				<h2>
					<a href={`/work/${trending.slug}`}>{trending.title}</a>
				</h2>
				<p class="summary">{trending.summary}</p>
				{#if trending.tags.length > 0}
					<ul class="tags">
						{#each trending.tags as tag (tag)}
							<li>{tag}</li>
						{/each}
					</ul>
				{/if}
				<div class="card-actions">
					<a href={`/work/${trending.slug}`} class="btn">Read case study</a>
					{#if trending.repoUrl}
						<a
							href={trending.repoUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="btn"
							use:trackClick={{ slug: trending.slug, eventType: 'repo_click' }}
						>
							Repo
						</a>
					{/if}
				</div>
			</article>
		{/if}
	</div>
</section>

<section class="recent-notes" aria-label="Recent build logs">
	<div class="section-head">
		<h2>Recent Build Logs</h2>
		<a href="/notes" class="view-all">All notes →</a>
	</div>
	<div class="notes-grid">
		{#each data.recentNotes as note (note.slug)}
			<a href={`/notes/${note.slug}`} class="note-card">
				<span class="note-date">{note.date}</span>
				<h3>{note.title}</h3>
				<p>{note.summary}</p>
			</a>
		{/each}
	</div>
</section>

<style>
	.hero {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		padding: 1.5rem 0 2.5rem;
		border-bottom: 1px solid rgba(51, 255, 178, 0.16);
	}
	.hero-copy {
		max-width: 680px;
	}
	.eyebrow {
		margin: 0 0 0.65rem;
		font-size: 0.82rem;
		color: var(--accent-cyan, #33ffb2);
		letter-spacing: 0.03em;
	}
	h1 {
		margin: 0 0 0.75rem;
		font-size: clamp(1.85rem, 4vw, 2.5rem);
		color: #f3fff9;
		letter-spacing: -0.02em;
	}
	.bio {
		margin: 0;
		font-size: 0.96rem;
		line-height: 1.65;
		color: rgba(255, 255, 255, 0.78);
	}
	.hero-visual {
		flex-shrink: 0;
	}

	.showcase {
		padding: 2.25rem 0;
	}
	.showcase-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}
	.showcase-card {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding: 1.5rem;
		background: rgba(10, 28, 25, 0.84);
		border: 1px solid rgba(51, 255, 178, 0.24);
		border-radius: 8px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.28);
	}
	.showcase-card.flagship {
		border-color: rgba(51, 255, 178, 0.5);
	}
	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}
	.badge {
		display: inline-block;
		padding: 0.2rem 0.6rem;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--bg-dark, #0a1c19);
		background: var(--accent-cyan, #33ffb2);
	}
	.badge.subtle {
		color: var(--accent-cyan, #33ffb2);
		background: rgba(51, 255, 178, 0.12);
		border: 1px solid rgba(51, 255, 178, 0.35);
	}
	.date {
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.52);
	}
	.showcase-card h2 {
		margin: 0;
		font-size: 1.25rem;
	}
	.showcase-card h2 a {
		color: #f3fff9;
		text-decoration: none;
	}
	.showcase-card h2 a:hover {
		color: var(--accent-cyan, #33ffb2);
	}
	.summary {
		margin: 0;
		font-size: 0.88rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.76);
		flex: 1;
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
		padding: 0.15rem 0.5rem;
		font-size: 0.72rem;
		border-radius: 4px;
		border: 1px solid rgba(51, 255, 178, 0.2);
		color: rgba(255, 255, 255, 0.7);
	}
	.card-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-top: 0.35rem;
	}
	.btn {
		display: inline-block;
		padding: 0.45rem 0.85rem;
		border-radius: 4px;
		border: 1px solid rgba(51, 255, 178, 0.4);
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.82rem;
		transition:
			background 0.15s,
			color 0.15s;
	}
	.btn:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	.btn.primary {
		background: rgba(51, 255, 178, 0.14);
		font-weight: 600;
	}

	.recent-notes {
		padding-top: 1.5rem;
		border-top: 1px solid rgba(51, 255, 178, 0.16);
	}
	.section-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1rem;
	}
	.section-head h2 {
		margin: 0;
		font-size: 1.15rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.view-all {
		font-size: 0.82rem;
		color: rgba(255, 255, 255, 0.7);
		text-decoration: none;
	}
	.view-all:hover {
		color: var(--neon, #00ff00);
	}
	.notes-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
		gap: 1rem;
	}
	.note-card {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding: 1rem 1.1rem;
		background: rgba(10, 28, 25, 0.62);
		border: 1px solid rgba(51, 255, 178, 0.18);
		border-radius: 6px;
		text-decoration: none;
		color: inherit;
		transition: border-color 0.15s;
	}
	.note-card:hover {
		border-color: rgba(51, 255, 178, 0.55);
	}
	.note-date {
		font-size: 0.72rem;
		color: rgba(255, 255, 255, 0.5);
	}
	.note-card h3 {
		margin: 0;
		font-size: 0.96rem;
		color: #f3fff9;
	}
	.note-card p {
		margin: 0;
		font-size: 0.8rem;
		line-height: 1.5;
		color: rgba(255, 255, 255, 0.68);
	}

	@media (max-width: 768px) {
		.hero {
			flex-direction: column;
			align-items: flex-start;
		}
		.hero-visual {
			align-self: center;
		}
		.showcase-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
