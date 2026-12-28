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
		margin: 1.75rem 0;
	}
	.model-frame {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 2rem 1.25rem;
		background: var(--surface);
		border: 1px dashed var(--border-strong);
		border-radius: 10px;
		text-align: center;
	}
	.model-note {
		margin: 0;
		font-size: 0.84rem;
		color: var(--text-muted);
		word-break: break-all;
	}
	.model-link {
		display: inline-block;
		padding: 0.48rem 0.95rem;
		border: 1px solid var(--border-strong);
		background: var(--accent-soft);
		border-radius: 6px;
		color: var(--accent);
		text-decoration: none;
		font-size: 0.86rem;
		font-weight: 500;
	}
	.model-link:hover {
		background: var(--accent);
		color: var(--accent-ink);
	}
	figcaption {
		margin-top: 0.55rem;
		font-size: 0.8rem;
		color: var(--text-subtle);
	}
</style>
