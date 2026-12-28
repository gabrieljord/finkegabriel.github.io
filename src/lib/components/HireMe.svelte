<script>
	/**
	 * @type {{
	 *   coverPhoto?: string;
	 *   name?: string;
	 *   linkedinUrl?: string;
	 *   body?: string;
	 *   children?: import('svelte').Snippet;
	 * }}
	 */
	let {
		coverPhoto = '',
		name = 'Gabriel F.',
		linkedinUrl = 'https://www.linkedin.com/in/gabriel-finke-1a647b229',
		body = '',
		children
	} = $props();
</script>

<section class="hire-card">
	<a href={linkedinUrl} target="_blank" rel="noopener noreferrer" class="name-link">
		<h2>{name}</h2>
	</a>

	<div class="hire-body">
		{#if coverPhoto}
			<img src={coverPhoto} alt={name} class="portrait" width="250" height="250" />
		{/if}
		<div class="copy">
			{#if children}
				{@render children()}
			{:else if body}
				<p>{body}</p>
			{/if}
		</div>
	</div>
</section>

<style>
	.hire-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.25rem;
		padding: 1.5rem;
		text-align: center;
	}
	.name-link {
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
	}
	.name-link:hover {
		color: var(--neon, #00ff00);
	}
	h2 {
		margin: 0;
		font-size: 1.4rem;
	}
	.hire-body {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: center;
		gap: 1.5rem;
		max-width: 720px;
	}
	.portrait {
		width: 250px;
		height: 250px;
		object-fit: cover;
		border-radius: 12px;
		border: 2px solid var(--accent-cyan, #33ffb2);
	}
	.copy {
		flex: 1;
		min-width: 240px;
		text-align: left;
		line-height: 1.6;
	}
</style>
