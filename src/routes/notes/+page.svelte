<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Notes | Gabriel Finke</title>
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
		margin-bottom: 1.75rem;
	}
	h1 {
		margin: 0 0 0.4rem;
		font-size: 1.6rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.page-head p {
		margin: 0;
		font-size: 0.9rem;
		color: rgba(255, 255, 255, 0.7);
	}
	.list {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}
	.item-card {
		padding: 1.2rem 1.4rem;
		background: rgba(10, 28, 25, 0.72);
		border: 1px solid rgba(51, 255, 178, 0.2);
		border-radius: 8px;
	}
	.date {
		font-size: 0.74rem;
		color: rgba(255, 255, 255, 0.52);
	}
	h2 {
		margin: 0.25rem 0 0.4rem;
		font-size: 1.1rem;
	}
	h2 a {
		color: #f3fff9;
		text-decoration: none;
	}
	h2 a:hover {
		color: var(--accent-cyan, #33ffb2);
	}
	.item-card p {
		margin: 0 0 0.65rem;
		font-size: 0.86rem;
		line-height: 1.55;
		color: rgba(255, 255, 255, 0.74);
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
		padding: 0.12rem 0.45rem;
		font-size: 0.7rem;
		border: 1px solid rgba(51, 255, 178, 0.18);
		border-radius: 4px;
		color: rgba(255, 255, 255, 0.65);
	}
</style>
