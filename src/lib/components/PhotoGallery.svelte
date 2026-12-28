<script>
	/**
	 * @type {{
	 *   photos: { src: string; alt?: string }[];
	 * }}
	 */
	let { photos } = $props();
</script>

<div class="gallery">
	{#each photos as photo, index (photo.src)}
		<figure class="gallery-item">
			<img src={photo.src} alt={photo.alt ?? `Gallery photo ${index + 1}`} loading="lazy" />
		</figure>
	{/each}
</div>

<style>
	.gallery {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
		gap: 0.75rem;
		margin-top: 1rem;
	}
	.gallery-item {
		margin: 0;
		overflow: hidden;
		border-radius: 8px;
		border: 1px solid rgba(51, 255, 178, 0.2);
		background: rgba(0, 0, 0, 0.25);
		aspect-ratio: 1;
	}
	.gallery-item img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
</style>
