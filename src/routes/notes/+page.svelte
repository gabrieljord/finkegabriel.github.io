<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Notes | Gabriel Jordan</title>
</svelte:head>

<section class="index-page">
	<header class="page-head">
		<h1>Build Logs &amp; Notes</h1>
		<p>Field experiments, hardware kits, gear logs, and rough prototypes.</p>
	</header>

	<div class="list">
		{#each data.notes as note (note.slug)}
			<article class="item-card">
				<span class="date">{note.date}</span>
				<h2><a href={`/notes/${note.slug}`}>{note.title}</a></h2>
				<p>{note.summary}</p>
				{#if note.tags.length > 0}
					<ul class="tags">
						{#each note.tags as tag (tag)}
							<li>{tag}</li>
						{/each}
					</ul>
				{/if}
			</article>
		{/each}
	</div>
</section>

<style>
	.page-head {
		margin-bottom: 2rem;
	}
	h1 {
		margin: 0 0 0.45rem;
		font-size: 1.85rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--text-strong);
	}
	.page-head p {
		margin: 0;
		font-size: 0.96rem;
		color: var(--text-muted);
	}
	.list {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.item-card {
		padding: 1.3rem 1.5rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		transition:
			border-color 0.15s ease,
			background-color 0.15s ease;
	}
	.item-card:hover {
		background: var(--surface-hover);
		border-color: var(--border-strong);
	}
	.date {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--text-subtle);
	}
	h2 {
		margin: 0.3rem 0 0.45rem;
		font-size: 1.14rem;
		font-weight: 600;
	}
	h2 a {
		color: var(--text-strong);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	h2 a:hover {
		color: var(--accent);
	}
	.item-card p {
		margin: 0 0 0.75rem;
		font-size: 0.92rem;
		line-height: 1.6;
		color: var(--text-muted);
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
</style>
