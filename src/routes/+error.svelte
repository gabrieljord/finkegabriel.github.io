<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | Gabriel Jordan</title>
</svelte:head>

<section class="error-view">
	<h1>{page.status}</h1>
	<p>{page.error?.message ?? 'Page not found.'}</p>
	<a href="/">Return Home</a>
</section>

<style>
	.error-view {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 260px;
		text-align: center;
		gap: 0.85rem;
	}
	h1 {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 2.5rem;
		color: var(--text-strong);
	}
	p {
		margin: 0;
		color: var(--text-muted);
	}
	a {
		color: var(--accent);
		text-decoration: none;
		border: 1px solid var(--border-strong);
		background: var(--accent-soft);
		padding: 0.5rem 1rem;
		border-radius: 6px;
		font-size: 0.88rem;
		font-weight: 500;
	}
	a:hover {
		background: var(--accent);
		color: var(--accent-ink);
	}
</style>
