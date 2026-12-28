<script lang="ts">
	import { onMount } from 'svelte';
	import ProfileCard from '$lib/components/ProfileCard.svelte';
	import { trackClick } from '$lib/telemetry';

	let attributionSlug = $state('');

	onMount(() => {
		const ref = new URLSearchParams(window.location.search).get('ref');
		if (ref) attributionSlug = ref;
	});
</script>

<svelte:head>
	<title>About | Gabriel Jordan</title>
</svelte:head>

<section class="about-page">
	<ProfileCard
		image="https://avatars2.githubusercontent.com/u/40010444?s=460&v=4"
		name="Gabriel Jordan"
		headline="Spatial Software · Distributed & Edge Systems · Functional Hardware"
		about="Independent systems builder with 9+ years across energy, water utilities, fiber optic telecom, and software development. Based in Phoenix, AZ."
		email="gabriel.finke98@gmail.com"
		location="Phoenix, AZ"
		linkedinUrl="https://www.linkedin.com/in/gabriel-finke-1a647b229"
		githubUrl="https://github.com/finkegabriel"
	/>

	<div class="availability-note">
		<h2>Availability &amp; Contact</h2>
		<p>
			Selectively available for high-impact senior/staff engineering roles and B2B spatial
			automation consulting. Best reached by email with a concise note on the system, bottleneck, or
			role.
		</p>
		<div class="contact-actions">
			<a
				href="mailto:gabriel.finke98@gmail.com"
				class="contact-btn primary"
				use:trackClick={{ slug: attributionSlug, eventType: 'contact_click' }}
			>
				gabriel.finke98@gmail.com
			</a>
			<a
				href="https://www.linkedin.com/in/gabriel-finke-1a647b229"
				target="_blank"
				rel="noopener noreferrer"
				class="contact-btn"
				use:trackClick={{ slug: attributionSlug, eventType: 'contact_click' }}
			>
				LinkedIn
			</a>
		</div>
	</div>
</section>

<style>
	.about-page {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		max-width: 780px;
		margin: 0 auto;
	}
	.availability-note {
		padding: 1.6rem;
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
	}
	h2 {
		margin: 0 0 0.65rem;
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--text-strong);
	}
	p {
		margin: 0 0 1.2rem;
		font-size: 0.95rem;
		line-height: 1.7;
		color: var(--text-muted);
	}
	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.contact-btn {
		display: inline-block;
		padding: 0.52rem 1rem;
		border: 1px solid var(--border);
		border-radius: 6px;
		color: var(--text);
		text-decoration: none;
		font-size: 0.88rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease,
			color 0.15s ease;
	}
	.contact-btn:hover {
		border-color: var(--border-strong);
		color: var(--accent-hover);
	}
	.contact-btn.primary {
		background: var(--accent-soft);
		border-color: var(--border-strong);
		color: var(--accent);
	}
	.contact-btn.primary:hover {
		background: var(--accent);
		color: var(--accent-ink);
	}
</style>
