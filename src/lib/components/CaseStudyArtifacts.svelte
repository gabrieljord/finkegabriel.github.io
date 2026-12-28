<script lang="ts">
	import { trackClick } from '$lib/telemetry';
	import type { ContentMeta } from '$lib/content';

	let { project }: { project: ContentMeta } = $props();
</script>

<section class="artifacts" aria-label="Artifacts and verification">
	<h2>Artifacts &amp; Verification</h2>
	<div class="artifact-links">
		{#if project.demoUrl}
			<a
				href={project.demoUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="artifact-btn primary"
				use:trackClick={{ slug: project.slug, eventType: 'demo_launch' }}
			>
				Launch Live Demo
			</a>
		{/if}
		{#if project.repoUrl}
			<a
				href={project.repoUrl}
				target="_blank"
				rel="noopener noreferrer"
				class="artifact-btn"
				use:trackClick={{ slug: project.slug, eventType: 'repo_click' }}
			>
				Source Repository
			</a>
		{/if}
		{#if project.cadRepo}
			<a
				href={`${project.cadRepo.replace(/\/$/, '')}/releases`}
				target="_blank"
				rel="noopener noreferrer"
				class="artifact-btn"
				use:trackClick={{ slug: project.slug, eventType: 'repo_click' }}
			>
				CAD &amp; Hardware Releases
			</a>
		{/if}
		<a
			href={`/about?ref=${encodeURIComponent(project.slug)}`}
			class="artifact-btn subtle"
			use:trackClick={{ slug: project.slug, eventType: 'contact_click' }}
		>
			Discuss a similar system
		</a>
	</div>
</section>

<style>
	.artifacts {
		margin-top: 2.75rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--border);
	}
	h2 {
		margin: 0 0 1rem;
		font-size: 1.1rem;
		font-weight: 600;
		color: var(--text-strong);
	}
	.artifact-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.7rem;
	}
	.artifact-btn {
		display: inline-block;
		padding: 0.52rem 0.98rem;
		border: 1px solid var(--border-strong);
		border-radius: 6px;
		color: var(--accent);
		text-decoration: none;
		font-size: 0.86rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			color 0.15s ease,
			border-color 0.15s ease;
	}
	.artifact-btn:hover {
		background: var(--accent);
		color: var(--accent-ink);
	}
	.artifact-btn.primary {
		background: var(--accent-soft);
	}
	.artifact-btn.subtle {
		border-color: var(--border);
		color: var(--text-muted);
	}
	.artifact-btn.subtle:hover {
		background: var(--surface-hover);
		color: var(--text-strong);
		border-color: var(--border-strong);
	}
</style>
