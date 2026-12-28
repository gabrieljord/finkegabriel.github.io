<script lang="ts">
	let { data } = $props();
</script>

<svelte:head>
	<title>Work | Gabriel Finke</title>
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
		gap: 1rem;
	}
	.item-card {
		padding: 1.35rem 1.5rem;
		background: rgba(10, 28, 25, 0.78);
		border: 1px solid rgba(51, 255, 178, 0.22);
		border-radius: 8px;
	}
	.meta-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		margin-bottom: 0.4rem;
	}
	.date {
		font-size: 0.76rem;
		color: rgba(255, 255, 255, 0.52);
	}
	.pinned-badge {
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		font-size: 0.7rem;
		font-weight: 600;
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	h2 {
		margin: 0 0 0.5rem;
		font-size: 1.2rem;
	}
	h2 a {
		color: #f3fff9;
		text-decoration: none;
	}
	h2 a:hover {
		color: var(--accent-cyan, #33ffb2);
	}
	.item-card p {
		margin: 0 0 0.75rem;
		font-size: 0.88rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.75);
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
		border: 1px solid rgba(51, 255, 178, 0.2);
		border-radius: 4px;
		color: rgba(255, 255, 255, 0.7);
	}
</style>
