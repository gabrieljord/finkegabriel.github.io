<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Work | Gabriel Jordan</title>
</svelte:head>

<section class="index-page">
	<header class="page-head">
		<h1>Work</h1>
		<p>Case studies covering operational framing, architecture trade-offs, and artifacts.</p>
	</header>

	<div class="list">
		{#each data.work as item (item.slug)}
			<article class="item-card">
				<div class="meta-row">
					<span class="date">{item.date}</span>
					{#if item.pinned}
						<span class="pinned-badge">Pinned flagship</span>
					{/if}
				</div>
				<h2><a href={`/work/${item.slug}`}>{item.title}</a></h2>
				<p>{item.summary}</p>
				{#if item.tags.length > 0}
					<ul class="tags">
						{#each item.tags as tag (tag)}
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
		gap: 1rem;
	}
	.item-card {
		padding: 1.5rem 1.6rem;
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
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.45rem;
	}
	.date {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--text-subtle);
	}
	.pinned-badge {
		padding: 0.16rem 0.55rem;
		border-radius: 999px;
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 500;
		background: var(--accent);
		color: var(--accent-ink);
	}
	h2 {
		margin: 0 0 0.5rem;
		font-size: 1.24rem;
		font-weight: 600;
		letter-spacing: -0.015em;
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
		margin: 0 0 0.85rem;
		font-size: 0.94rem;
		line-height: 1.65;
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
		padding: 0.16rem 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border);
		border-radius: 4px;
		color: var(--text-subtle);
	}
</style>
