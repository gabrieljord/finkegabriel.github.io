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
		background: var(--surface);
		border: 1px solid var(--border);
		border-radius: 10px;
		width: 100%;
		max-width: 780px;
		margin: 0 auto;
		overflow: hidden;
	}
	.cover-photo {
		height: 112px;
		background: linear-gradient(135deg, #1b2824 0%, #151d1b 55%, #1d2a26 100%);
		border-bottom: 1px solid var(--border);
	}
	.profile-info {
		padding: 1.35rem 1.6rem 1.8rem;
		position: relative;
	}
	.profile-img {
		width: 112px;
		height: 112px;
		border-radius: 50%;
		border: 3px solid var(--surface);
		box-shadow: 0 0 0 1px var(--border-strong);
		position: absolute;
		top: -56px;
		left: 1.6rem;
		object-fit: cover;
		background: var(--bg);
	}
	.profile-details {
		margin-left: 136px;
		text-align: left;
	}
	h1 {
		margin: 0 0 0.25rem;
		font-size: 1.55rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: var(--text-strong);
	}
	h3 {
		margin: 0 0 0.75rem;
		font-size: 0.92rem;
		font-weight: 500;
		color: var(--accent);
	}
	.about {
		margin: 0.75rem 0 0;
		font-size: 0.94rem;
		line-height: 1.68;
		color: var(--text-muted);
	}
	.contact-info {
		margin-top: 1.1rem;
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.88rem;
		color: var(--text-muted);
	}
	.contact-info a {
		color: var(--accent);
		text-decoration: none;
	}
	.contact-info a:hover {
		color: var(--accent-hover);
	}
	.social-links {
		margin-top: 1.1rem;
		display: flex;
		gap: 1.15rem;
	}
	.social-links a {
		color: var(--accent);
		text-decoration: none;
		font-size: 0.88rem;
		font-weight: 500;
	}
	.social-links a:hover {
		color: var(--accent-hover);
	}
	@media (max-width: 600px) {
		.profile-details {
			margin-left: 0;
			margin-top: 66px;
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
