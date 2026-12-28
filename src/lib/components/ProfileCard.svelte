<script>
	/**
	 * @type {{
	 *   image?: string;
	 *   name?: string;
	 *   headline?: string;
	 *   about?: string;
	 *   email?: string;
	 *   location?: string;
	 *   linkedinUrl?: string;
	 *   githubUrl?: string;
	 * }}
	 */
	let {
		image = 'https://avatars2.githubusercontent.com/u/40010444?s=460&v=4',
		name = 'Gabriel F.',
		headline = 'GIS Professional | Software Developer',
		about = '',
		email = '',
		location = 'Phoenix, AZ',
		linkedinUrl = 'https://www.linkedin.com/in/gabriel-finke-1a647b229',
		githubUrl = 'https://github.com/finkegabriel'
	} = $props();
</script>

<div class="profile-card">
	<div class="cover-photo"></div>
	<div class="profile-info">
		<img src={image} alt={name} class="profile-img" />
		<div class="profile-details">
			<h1>{name}</h1>
			<h3>{headline}</h3>
			{#if about}
				<p class="about">{about}</p>
			{/if}
			{#if email || location}
				<div class="contact-info">
					{#if email}
						<span>Email: <a href={`mailto:${email}`}>{email}</a></span>
					{/if}
					{#if location}
						<span>Location: {location}</span>
					{/if}
				</div>
			{/if}
			{#if linkedinUrl || githubUrl}
				<div class="social-links">
					{#if linkedinUrl}
						<a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
					{/if}
					{#if githubUrl}
						<a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
					{/if}
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.profile-card {
		background: rgba(10, 28, 25, 0.9);
		border: 1px solid rgba(51, 255, 178, 0.25);
		border-radius: 10px;
		width: 100%;
		max-width: 800px;
		margin: 0 auto;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
		overflow: hidden;
	}
	.cover-photo {
		height: 120px;
		background: linear-gradient(135deg, #144f18 0%, #0a1c19 55%, #123e36 100%);
		border-bottom: 1px solid rgba(51, 255, 178, 0.2);
	}
	.profile-info {
		padding: 1.25rem 1.5rem 1.75rem;
		position: relative;
	}
	.profile-img {
		width: 120px;
		height: 120px;
		border-radius: 50%;
		border: 3px solid var(--accent-cyan, #33ffb2);
		position: absolute;
		top: -60px;
		left: 1.5rem;
		object-fit: cover;
		background: var(--bg-dark, #0a1c19);
		box-shadow: 0 0 18px rgba(51, 255, 178, 0.3);
	}
	.profile-details {
		margin-left: 145px;
		text-align: left;
	}
	h1 {
		margin: 0 0 0.25rem;
		font-size: 1.6rem;
		color: var(--accent-cyan, #33ffb2);
	}
	h3 {
		margin: 0 0 0.75rem;
		font-size: 0.95rem;
		font-weight: 500;
		color: rgba(255, 255, 255, 0.7);
	}
	.about {
		margin: 0.75rem 0 0;
		font-size: 0.9rem;
		line-height: 1.6;
		color: #e0e0e0;
	}
	.contact-info {
		margin-top: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.85rem;
		color: rgba(255, 255, 255, 0.75);
	}
	.contact-info a {
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
	}
	.contact-info a:hover {
		color: var(--neon, #00ff00);
	}
	.social-links {
		margin-top: 1rem;
		display: flex;
		gap: 1rem;
	}
	.social-links a {
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 600;
	}
	.social-links a:hover {
		color: var(--neon, #00ff00);
		text-shadow: 0 0 8px rgba(0, 255, 0, 0.4);
	}
	@media (max-width: 600px) {
		.profile-details {
			margin-left: 0;
			margin-top: 68px;
			text-align: center;
		}
		.profile-img {
			left: 50%;
			transform: translateX(-50%);
		}
		.social-links {
			justify-content: center;
		}
	}
</style>
