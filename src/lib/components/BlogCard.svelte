<script>
	/**
	 * @type {{
	 *   title: string;
	 *   date?: string;
	 *   coverPhoto?: string;
	 *   url: string;
	 *   isDisabled?: boolean;
	 *   status?: string;
	 * }}
	 */
	let { title, date = '', coverPhoto = '', url, isDisabled = false, status = '' } = $props();
</script>

<article class="blog-card">
	{#if status}
		<div class="status-badge" aria-label={`Status: ${status}`}>
			<span>Status: {status}</span>
		</div>
	{/if}

	<div class="card-content">
		<h2 class="card-title">{title}</h2>
		{#if date}
			<p class="card-date">{date}</p>
		{/if}
		{#if coverPhoto}
			<div class="image-wrap">
				<img src={coverPhoto} alt={title} class="cover-photo" />
			</div>
		{/if}
	</div>

	<div class="card-actions">
		{#if isDisabled}
			<button type="button" class="read-btn" disabled>Continue Reading...</button>
		{:else}
			<a href={url} class="read-btn">Continue Reading...</a>
		{/if}
	</div>
</article>

<style>
	.blog-card {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		padding: 1.5rem;
		background: rgba(10, 28, 25, 0.9);
		border: 1px solid rgba(51, 255, 178, 0.25);
		border-radius: 8px;
		box-shadow: 0 4px 18px rgba(0, 0, 0, 0.35);
	}
	.status-badge {
		align-self: flex-end;
		padding: 0.25rem 0.7rem;
		background: rgba(51, 255, 178, 0.12);
		border: 1px solid rgba(51, 255, 178, 0.35);
		border-radius: 999px;
		color: var(--accent-cyan, #33ffb2);
		font-size: 0.75rem;
		font-weight: 600;
	}
	.card-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.65rem;
		width: 100%;
	}
	.card-title {
		margin: 0;
		font-size: 1.15rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.card-date {
		margin: 0;
		font-size: 0.8rem;
		color: rgba(255, 255, 255, 0.55);
	}
	.image-wrap {
		margin-top: 0.25rem;
	}
	.cover-photo {
		width: 250px;
		height: 250px;
		max-width: 100%;
		object-fit: cover;
		border-radius: 16px;
		border: 1px solid rgba(51, 255, 178, 0.25);
	}
	.card-actions {
		margin-top: 0.25rem;
	}
	.read-btn {
		display: inline-block;
		padding: 0.5rem 1rem;
		border: 1px solid var(--accent-cyan, #33ffb2);
		border-radius: 4px;
		background: transparent;
		color: var(--accent-cyan, #33ffb2);
		font-family: inherit;
		font-size: 0.85rem;
		text-decoration: none;
		cursor: pointer;
		transition:
			background 0.15s,
			color 0.15s;
	}
	.read-btn:hover:not(:disabled) {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	.read-btn:disabled {
		opacity: 0.45;
		border-color: rgba(255, 255, 255, 0.3);
		color: rgba(255, 255, 255, 0.5);
		cursor: not-allowed;
	}
</style>
