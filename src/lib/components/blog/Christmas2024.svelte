<script>
	import PostLayout from '$lib/components/PostLayout.svelte';
	import { christmas2024Photos as photos } from '$lib/posts/photos.js';

	let categoriesOpen = $state(false);

	const sections = [
		{
			id: 'electrical',
			label: 'Electrical',
			items: [
				{
					name: 'Raspberry PI 5',
					url: 'https://amzn.to/3OpOAUS',
					src: photos.raspberryPi5,
					alt: 'Raspberry Pi 5',
					width: 240,
					height: 150
				},
				{
					name: 'Pine64 Soldering Iron',
					url: 'https://amzn.to/4eSo6Ge',
					src: photos.pine64,
					alt: 'Pine64 Soldering Iron',
					width: 150,
					height: 250
				},
				{
					name: 'TS100 Soldering Iron',
					url: 'https://amzn.to/4iaWHlK',
					src: photos.ts100,
					alt: 'TS100 Soldering Iron',
					width: 150,
					height: 200
				}
			]
		},
		{
			id: 'backpack',
			label: 'Backpack',
			items: [
				{
					name: '5.11 Rush 24',
					url: 'https://amzn.to/3VcUNat',
					src: photos.fiveEleven,
					alt: '5.11 Rush 24 Backpack',
					width: 240,
					height: 250
				},
				{
					name: 'MOLLE Pouch 4 Pack',
					url: 'https://amzn.to/3CNxD4a',
					src: photos.pouch,
					alt: 'MOLLE Pouch 4 Pack',
					width: 150,
					height: 150
				},
				{
					name: 'MOLLE Water Bottle Pouch',
					url: 'https://amzn.to/3Z9uIdv',
					src: photos.waterPouch,
					alt: 'MOLLE Water Bottle Pouch',
					width: 150,
					height: 200
				}
			]
		},
		{
			id: 'networking',
			label: 'Networking',
			items: [
				{
					name: 'GL.Inet travel router',
					url: 'https://amzn.to/3ARbotI',
					src: photos.glinet,
					alt: 'GL.Inet travel router',
					width: 150,
					height: 150
				}
			]
		},
		{
			id: 'toys',
			label: 'Toys',
			items: [
				{
					name: 'Lego Mars Perseverance Rover',
					url: 'https://amzn.to/4i0TJjX',
					src: photos.legoNasa,
					alt: 'Lego Mars Perseverance Rover',
					width: 150,
					height: 150
				},
				{
					name: 'Mastermind Board Game',
					url: 'https://amzn.to/4i56qKu',
					src: photos.mastermind,
					alt: 'Mastermind Board Game',
					width: 250,
					height: 150
				}
			]
		},
		{
			id: 'compute',
			label: 'Laptops / Compute',
			items: [
				{
					name: 'X1 Carbon nano',
					url: 'https://amzn.to/495RNT7',
					src: photos.x1Nano,
					alt: 'ThinkPad X1 Carbon Nano',
					width: 200,
					height: 150
				},
				{
					name: '2024 Apple MacBook Air',
					url: 'https://amzn.to/4eKdFEV',
					src: photos.macbook2024,
					alt: '2024 Apple MacBook Air',
					width: 200,
					height: 150
				}
			]
		},
		{
			id: 'wearables',
			label: 'Wearables',
			items: [
				{
					name: 'Garmin Instinct 2 Solar',
					url: 'https://amzn.to/3ZrivCg',
					src: photos.garmin2,
					alt: 'Garmin Instinct 2 Solar',
					width: 150,
					height: 150
				},
				{
					name: 'Apple Airpods pros 2',
					url: 'https://amzn.to/3OvhdjD',
					src: photos.podsPro2,
					alt: 'Apple AirPods Pro 2',
					width: 150,
					height: 175
				},
				{
					name: 'Apple Airpods 2nd generation',
					url: 'https://amzn.to/3CWbhxj',
					src: photos.pods2Gen,
					alt: 'Apple AirPods 2nd generation',
					width: 150,
					height: 200
				}
			]
		},
		{
			id: 'tools',
			label: 'Tools',
			items: [
				{
					name: 'XCool Precision Screw Driver',
					url: 'https://amzn.to/3Os2GFq',
					src: photos.xcool,
					alt: 'XCool Precision Screwdriver',
					width: 150,
					height: 200
				},
				{
					name: 'Klein Precision Screw Driver',
					url: 'https://amzn.to/3Owr88k',
					src: photos.klein,
					alt: 'Klein Precision Screwdriver',
					width: 150,
					height: 150
				}
			]
		}
	];
</script>

<PostLayout title="Tech Christmas Gift Ideas 2024">
	<b>Intro:</b>
	<p>
		The holidays are fast approaching, and finding the perfect gift for the tech enthusiast in your
		life can be daunting. But fear not! I've compiled a list of the best tech gadgets and
		accessories for 2024 that are sure to bring a smile to anyone's face. Plus, as an Amazon
		Affiliate, I’ve included handy links to make your shopping easier—buying through these links
		supports this blog at no extra cost to you!
	</p>

	<button
		type="button"
		class="collapsible"
		aria-expanded={categoriesOpen}
		onclick={() => (categoriesOpen = !categoriesOpen)}
	>
		Categories
	</button>

	{#if categoriesOpen}
		<nav class="categories" aria-label="Gift categories">
			<ul>
				{#each sections as section (section.id)}
					<li><a href={`#${section.id}`}>{section.label}</a></li>
				{/each}
			</ul>
		</nav>
	{/if}

	{#each sections as section (section.id)}
		<section id={section.id} class="gift-section">
			<h2>{section.label}</h2>
			{#each section.items as item (item.url)}
				<div class="gift-item">
					<h3>{item.name}</h3>
					<a href={item.url} target="_blank" rel="noopener noreferrer">
						<img src={item.src} alt={item.alt} width={item.width} height={item.height} />
					</a>
					<p><a href={item.url} target="_blank" rel="noopener noreferrer">Shop Now on Amazon</a></p>
				</div>
			{/each}
		</section>
	{/each}
</PostLayout>

<style>
	.collapsible {
		background-color: rgba(51, 255, 178, 0.12);
		color: var(--accent-cyan, #33ffb2);
		cursor: pointer;
		padding: 0.9rem 1rem;
		width: 100%;
		border: 1px solid rgba(51, 255, 178, 0.35);
		border-radius: 6px;
		text-align: left;
		font-family: inherit;
		font-size: 0.95rem;
	}
	.categories {
		padding: 0.75rem 1rem;
		margin-bottom: 1rem;
		border: 1px solid rgba(51, 255, 178, 0.2);
		border-top: 0;
		border-radius: 0 0 6px 6px;
	}
	.categories ul {
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.gift-section {
		margin-top: 1.5rem;
		scroll-margin-top: 1rem;
	}
	.gift-item {
		margin: 1rem 0;
	}
	.gift-item h3 {
		font-size: 1rem;
		margin: 0 0 0.5rem;
	}
</style>
