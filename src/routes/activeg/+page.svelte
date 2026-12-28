<script>
	import activeg1 from '$lib/assets/img/activeg/1.png';
</script>

<svelte:head>
	<title>ActiveG | Gabe Finke</title>
</svelte:head>

<section class="activeg">
	<h1>ActiveG</h1>
	<img src={activeg1} alt="ActiveG showcase" />
</section>

<style>
	.activeg {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
	h1 {
		margin: 0;
		color: var(--accent-cyan, #33ffb2);
	}
	img {
		max-width: 100%;
		height: auto;
		border-radius: 8px;
		border: 1px solid rgba(51, 255, 178, 0.25);
	}
</style>
