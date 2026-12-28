<script>
	import briefIcon from '$lib/assets/img/brief.jpeg';

	const items = [
		{ label: 'Iceddev', href: '/iceddev' },
		{ label: 'MedProject', href: '/medproject' },
		{ label: 'USDA', href: '/work/usda-htp' },
		{ label: 'ActiveG', href: '/activeg' }
	];
</script>

<svelte:head>
	<title>Portfolio | Gabe Finke</title>
</svelte:head>

<section class="portfolio">
	<img alt="Work" src={briefIcon} width="50" height="50" class="icon" />
	<hr />
	<nav class="links" aria-label="Portfolio items">
		{#each items as item (item.href)}
			<a href={item.href} class="portfolio-btn">{item.label}</a>
		{/each}
	</nav>
</section>

<style>
	.portfolio {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		padding: 1.5rem 0;
	}
	.icon {
		border-radius: 6px;
		object-fit: cover;
	}
	hr {
		width: 50%;
		border: 0;
		border-top: 1px solid rgba(51, 255, 178, 0.25);
	}
	.links {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.75rem;
	}
	.portfolio-btn {
		padding: 0.5rem 1rem;
		border: 1px solid var(--accent-cyan, #33ffb2);
		border-radius: 4px;
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.9rem;
		transition:
			background 0.15s,
			color 0.15s;
	}
	.portfolio-btn:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
</style>
