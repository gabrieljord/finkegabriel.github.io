<script>
	import { page } from '$app/state';
	import codeIcon from '$lib/assets/img/code.png';

	/** @type {{ pathname?: string }} */
	let { pathname = page.url.pathname } = $props();
</script>

<header class="app-bar">
	<img alt="code" src={codeIcon} class="brand-icon" />
	<nav aria-label="Primary">
		<ul class="nav-list">
			<li>
				<a href="/" class:active={pathname === '/'}>Home</a>
			</li>
			<li>
				<a
					href="/blog"
					class:active={pathname.startsWith('/blog') ||
						pathname.startsWith('/bat') ||
						pathname.startsWith('/post')}
				>
					Blog
				</a>
			</li>
			<li>
				<a href="/portfolio" class:active={pathname.startsWith('/portfolio')}>Portfolio</a>
			</li>
			<li>
				<a href="/hireme" class:active={pathname.startsWith('/hireme')}>Hire Me</a>
			</li>
			<li>
				<a href="https://donate.stripe.com/9AQ6pz0t3a0Veze6op" rel="noreferrer" target="_blank">
					Donate
				</a>
			</li>
		</ul>
	</nav>
</header>

<style>
	.app-bar {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.6rem 1.25rem;
		background: var(--glass, rgba(10, 28, 25, 0.85));
		border-bottom: 1px solid rgba(51, 255, 178, 0.2);
		backdrop-filter: blur(8px);
	}
	.brand-icon {
		height: 2.5rem;
		width: 2.5rem;
		object-fit: contain;
	}
	.nav-list {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	a {
		color: var(--text, #e0e0e0);
		text-decoration: none;
		font-size: 0.9rem;
		transition:
			color 0.2s,
			text-shadow 0.2s;
	}
	a:hover,
	a.active {
		color: var(--neon, #00ff00);
		text-shadow: 0 0 8px rgba(0, 255, 0, 0.4);
	}
</style>
