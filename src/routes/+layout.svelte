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
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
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
		font-family: var(--font-sans);
		min-height: 100vh;
		background: var(--bg);
		color: var(--text);
		display: flex;
		flex-direction: column;
	}

	.header {
		position: sticky;
		top: 0;
		z-index: 10;
		background: var(--surface-header);
		border-bottom: 1px solid var(--border);
		backdrop-filter: blur(10px);
	}
	.header-inner {
		max-width: 1060px;
		margin: 0 auto;
		padding: 0.9rem 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}
	.logo {
		font-family: var(--font-mono);
		font-size: 0.95rem;
		font-weight: 500;
		color: var(--text-strong);
		letter-spacing: -0.01em;
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.logo:hover {
		color: var(--accent);
	}
	.nav-links {
		display: flex;
		gap: 1.5rem;
	}
	.nav-links a {
		color: var(--text-muted);
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 500;
		transition: color 0.15s ease;
	}
	.nav-links a:hover {
		color: var(--text-strong);
	}
	.nav-links a.active {
		color: var(--accent);
	}

	.main {
		flex: 1;
		width: 100%;
	}
	.main-inner {
		max-width: 1060px;
		margin: 0 auto;
		padding: 2.5rem 1.5rem 4rem;
	}

	.footer {
		background: var(--bg);
		border-top: 1px solid var(--border);
		font-size: 0.84rem;
		color: var(--text-subtle);
	}
	.footer-inner {
		max-width: 1060px;
		margin: 0 auto;
		padding: 1.35rem 1.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1.5rem;
	}
	.availability {
		margin: 0;
		line-height: 1.55;
	}
	.footer a {
		color: var(--text-muted);
		text-decoration: none;
		transition: color 0.15s ease;
	}
	.footer a:hover {
		color: var(--accent);
	}
	.availability a {
		color: var(--accent);
	}
	.footer-links {
		display: flex;
		gap: 1.25rem;
	}

	@media (max-width: 600px) {
		.header-inner {
			flex-wrap: wrap;
			padding: 0.8rem 1.15rem;
		}
		.main-inner {
			padding: 1.75rem 1.15rem 3rem;
		}
		.nav-links {
			gap: 1.1rem;
		}
	}
</style>
