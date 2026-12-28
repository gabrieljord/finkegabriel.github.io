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
	<title>About | Gabriel Finke</title>
</svelte:head>

<section class="about-page">
	<ProfileCard
		image="https://avatars2.githubusercontent.com/u/40010444?s=460&v=4"
		name="Gabriel Finke"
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
				class="contact-btn"
				use:trackClick={{ slug: attributionSlug, eventType: 'contact_click' }}
			>
				gabriel.finke98@gmail.com
			</a>
			<a
				href="https://www.linkedin.com/in/gabriel-finke-1a647b229"
				target="_blank"
				rel="noopener noreferrer"
				class="contact-btn subtle"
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
		gap: 1.75rem;
		max-width: 800px;
		margin: 0 auto;
	}
	.availability-note {
		padding: 1.5rem;
		background: rgba(10, 28, 25, 0.78);
		border: 1px solid rgba(51, 255, 178, 0.22);
		border-radius: 10px;
	}
	h2 {
		margin: 0 0 0.65rem;
		font-size: 1.15rem;
		color: var(--accent-cyan, #33ffb2);
	}
	p {
		margin: 0 0 1.1rem;
		font-size: 0.9rem;
		line-height: 1.65;
		color: rgba(255, 255, 255, 0.78);
	}
	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.contact-btn {
		display: inline-block;
		padding: 0.5rem 0.95rem;
		border: 1px solid var(--accent-cyan, #33ffb2);
		border-radius: 4px;
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.85rem;
	}
	.contact-btn:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	.contact-btn.subtle {
		border-color: rgba(255, 255, 255, 0.28);
		color: rgba(255, 255, 255, 0.82);
	}
	.contact-btn.subtle:hover {
		background: rgba(255, 255, 255, 0.12);
		color: #fff;
	}
</style>
