<script lang="ts">
	/**
	 * Lightweight 3D preview container for .glb assets served from Cloudflare R2.
	 * Heavy CAD binaries (.step, .3mf, .stl) belong in external hardware polyrepos (GitHub Releases).
	 */
	let { src, title = '3D Hardware Preview' }: { src: string; title?: string } = $props();
</script>

<figure class="model-embed">
	<div class="model-frame">
		<p class="model-note">Interactive 3D asset (Cloudflare R2): <code>{src}</code></p>
		<a href={src} target="_blank" rel="noopener noreferrer" class="model-link">
			Open {title} (.glb)
		</a>
	</div>
	<figcaption>
		Lightweight <code>.glb</code> preview hosted externally on R2. Source CAD binaries live in the
		linked hardware repository releases.
	</figcaption>
</figure>

<style>
	.model-embed {
		margin: 1.5rem 0;
	}
	.model-frame {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 2rem 1.25rem;
		background: rgba(10, 28, 25, 0.9);
		border: 1px dashed rgba(51, 255, 178, 0.35);
		border-radius: 8px;
		text-align: center;
	}
	.model-note {
		margin: 0;
		font-size: 0.8rem;
		color: rgba(255, 255, 255, 0.7);
		word-break: break-all;
	}
	.model-link {
		display: inline-block;
		padding: 0.45rem 0.9rem;
		border: 1px solid var(--accent-cyan, #33ffb2);
		border-radius: 4px;
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.85rem;
	}
	.model-link:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	figcaption {
		margin-top: 0.5rem;
		font-size: 0.75rem;
		color: rgba(255, 255, 255, 0.55);
	}
</style>
