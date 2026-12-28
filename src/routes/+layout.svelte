<script>
	import '../index.css';
	import { page } from '$app/state';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	const pathname = $derived(page.url.pathname);
</script>

<svelte:head>
	<title>Gabriel Finke — Spatial Software &amp; Systems</title>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="shell">
	<header class="header">
		<div class="header-inner">
			<a href="/" class="logo">finkegabriel</a>
			<nav class="nav-links" aria-label="Main navigation">
				<a href="/" class:active={pathname === '/'}>Home</a>
				<a href="/work" class:active={pathname.startsWith('/work')}>Work</a>
				<a href="/notes" class:active={pathname.startsWith('/notes')}>Notes</a>
				<a href="/about" class:active={pathname.startsWith('/about')}>About</a>
			</nav>
		</div>
	</header>

	<main class="main">
		<div class="main-inner">
			{@render children()}
		</div>
	</main>

	<footer class="footer">
		<div class="footer-inner">
			<p class="availability">
				Selectively available for high-impact engineering roles and spatial automation consulting.
				<a href="/about">Get in touch</a>.
			</p>
			<div class="footer-links">
				<a href="https://github.com/finkegabriel" target="_blank" rel="noopener noreferrer">
					GitHub
				</a>
				<a
					href="https://www.linkedin.com/in/gabriel-finke-1a647b229"
					target="_blank"
					rel="noopener noreferrer"
				>
					LinkedIn
				</a>
				<a href="/privacy-policy">Privacy</a>
			</div>
		</div>
	</footer>
</div>

<style>
	.shell {
		--bg-dark: #0a1c19;
		--accent-cyan: #33ffb2;
		--accent-cyan-light: #66ffb2;
		--green-dark: #144f18;
		--neon: #00ff00;
		--text: #e0e0e0;
		--text-muted: rgba(255, 255, 255, 0.58);
		--glass: rgba(10, 28, 25, 0.88);
		--surface: rgba(10, 28, 25, 0.72);
		--border: rgba(51, 255, 178, 0.2);
		font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
		min-height: 100vh;
		background: var(--bg-dark);
		background-image:
			linear-gradient(rgba(0, 255, 0, 0.03) 1px, transparent 1px),
			linear-gradient(90deg, rgba(0, 255, 0, 0.03) 1px, transparent 1px);
		background-size: 24px 24px;
		color: var(--text);
		display: flex;
		flex-direction: column;
	}

	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: var(--glass);
		border-bottom: 1px solid var(--border);
		backdrop-filter: blur(8px);
	}
	.header-inner {
		max-width: 1120px;
		margin: 0 auto;
		padding: 0.75rem 1.25rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.logo {
		font-weight: 600;
		color: var(--accent-cyan);
		text-shadow: 0 0 12px rgba(51, 255, 178, 0.45);
		letter-spacing: 0.05em;
		text-decoration: none;
	}
	.nav-links {
		display: flex;
		gap: 1.5rem;
	}
	.nav-links a {
		color: var(--text);
		text-decoration: none;
		font-size: 0.9rem;
		transition:
			color 0.2s,
			text-shadow 0.2s;
	}
	.nav-links a:hover,
	.nav-links a.active {
		color: var(--neon);
		text-shadow: 0 0 8px rgba(0, 255, 0, 0.4);
	}

	.main {
		flex: 1;
		width: 100%;
	}
	.main-inner {
		max-width: 1120px;
		margin: 0 auto;
		padding: 2rem 1.25rem 3rem;
	}

	.footer {
		background: rgba(10, 28, 25, 0.92);
		border-top: 1px solid rgba(51, 255, 178, 0.16);
		font-size: 0.78rem;
		color: var(--text-muted);
	}
	.footer-inner {
		max-width: 1120px;
		margin: 0 auto;
		padding: 1.1rem 1.25rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
	}
	.availability {
		margin: 0;
		line-height: 1.5;
	}
	.footer a {
		color: var(--accent-cyan);
		text-decoration: none;
	}
	.footer a:hover {
		color: var(--neon);
	}
	.footer-links {
		display: flex;
		gap: 1.25rem;
	}

	@media (max-width: 600px) {
		.header-inner {
			flex-wrap: wrap;
		}
		.nav-links {
			gap: 1rem;
		}
	}
</style>
