<script>
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} | Gabe Finke</title>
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
		gap: 0.75rem;
	}
	h1 {
		margin: 0;
		font-size: 2.5rem;
		color: var(--accent-cyan, #33ffb2);
	}
	p {
		margin: 0;
		color: rgba(255, 255, 255, 0.7);
	}
	a {
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		border: 1px solid var(--accent-cyan, #33ffb2);
		padding: 0.45rem 0.9rem;
		border-radius: 4px;
	}
	a:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
</style>
