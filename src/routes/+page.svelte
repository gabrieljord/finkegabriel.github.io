<script lang="ts">
	import WireframeGlobe from '$lib/components/WireframeGlobe.svelte';
	import { trackClick } from '$lib/telemetry';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Gabriel Jordan — Spatial Software, Edge Systems &amp; Hardware</title>
</svelte:head>

<section class="hero">
	<div class="hero-copy">
		<p class="eyebrow">Spatial software · Distributed &amp; edge systems · Functional hardware</p>
		<h1>Gabriel Jordan</h1>
		<p class="bio">
			Independent systems builder with 9+ years across energy, water utilities, fiber telecom, and
			production software. I design geospatial platforms, resilient edge workflows, and practical
			field hardware that turn messy operational data into reliable decisions.
		</p>
	</div>
	<div class="hero-visual">
		<WireframeGlobe size={156} />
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
		gap: 2.5rem;
		padding: 1rem 0 2.75rem;
		border-bottom: 1px solid var(--border);
	}
	.hero-copy {
		max-width: 660px;
	}
	.eyebrow {
		margin: 0 0 0.75rem;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		color: var(--accent);
		letter-spacing: 0.02em;
	}
	h1 {
		margin: 0 0 0.85rem;
		font-size: clamp(2rem, 4vw, 2.6rem);
		font-weight: 600;
		line-height: 1.15;
		color: var(--text-strong);
		letter-spacing: -0.025em;
	}
	.bio {
		margin: 0;
		font-size: 1.02rem;
		line-height: 1.7;
		color: var(--text-muted);
	}
	.hero-visual {
		flex-shrink: 0;
	}

	.showcase {
		padding: 2.5rem 0;
	}
	.showcase-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}
	.showcase-card {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
		padding: 1.6rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		transition:
			border-color 0.15s ease,
			background-color 0.15s ease;
	}
	.showcase-card:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
	}
	.showcase-card.flagship {
		border-color: var(--border-strong);
	}
	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}
	.badge {
		display: inline-block;
		padding: 0.22rem 0.65rem;
		border-radius: 999px;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 500;
		color: var(--accent-ink);
		background: var(--accent);
	}
	.badge.subtle {
		color: var(--accent);
		background: var(--accent-soft);
		border: 1px solid var(--border-strong);
	}
	.date {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--text-subtle);
	}
	.showcase-card h2 {
		margin: 0;
		font-size: 1.28rem;
		font-weight: 600;
		letter-spacing: -0.015em;
	}
	.showcase-card h2 a {
		color: var(--text-strong);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.showcase-card h2 a:hover {
		color: var(--accent);
	}
	.summary {
		margin: 0;
		font-size: 0.94rem;
		line-height: 1.65;
		color: var(--text-muted);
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
		padding: 0.16rem 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border);
		color: var(--text-subtle);
	}
	.card-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-top: 0.25rem;
	}
	.btn {
		display: inline-block;
		padding: 0.5rem 0.95rem;
		border-radius: 6px;
		border: 1px solid var(--border);
		color: var(--text);
		text-decoration: none;
		font-size: 0.86rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease,
			color 0.15s ease;
	}
	.btn:hover {
		border-color: var(--border-strong);
		color: var(--accent-hover);
	}
	.btn.primary {
		background: var(--accent-soft);
		border-color: var(--border-strong);
		color: var(--accent);
	}
	.btn.primary:hover {
		background: var(--accent);
		color: var(--accent-ink);
	}

	.recent-notes {
		padding-top: 2rem;
		border-top: 1px solid var(--border);
	}
	.section-head {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1.15rem;
	}
	.section-head h2 {
		margin: 0;
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--text-strong);
	}
	.view-all {
		font-size: 0.86rem;
		color: var(--accent);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.view-all:hover {
		color: var(--accent-hover);
	}
	.notes-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: 1rem;
	}
	.note-card {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		padding: 1.15rem 1.25rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 8px;
		text-decoration: none;
		color: inherit;
		transition:
			border-color 0.15s ease,
			background-color 0.15s ease;
	}
	.note-card:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
	}
	.note-date {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--text-subtle);
	}
	.note-card h3 {
		margin: 0;
		font-size: 0.98rem;
		font-weight: 600;
		color: var(--text-strong);
	}
	.note-card p {
		margin: 0;
		font-size: 0.86rem;
		line-height: 1.55;
		color: var(--text-muted);
	}

	@media (max-width: 768px) {
		.hero {
			flex-direction: column;
			align-items: flex-start;
			gap: 1.5rem;
		}
		.hero-visual {
			align-self: center;
		}
		.showcase-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
