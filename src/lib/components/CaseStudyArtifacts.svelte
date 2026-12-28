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
		margin-top: 2.5rem;
		padding-top: 1.5rem;
		border-top: 1px solid rgba(51, 255, 178, 0.25);
	}
	h2 {
		margin: 0 0 1rem;
		font-size: 1.1rem;
		color: var(--accent-cyan, #33ffb2);
	}
	.artifact-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}
	.artifact-btn {
		display: inline-block;
		padding: 0.5rem 0.95rem;
		border: 1px solid rgba(51, 255, 178, 0.45);
		border-radius: 4px;
		color: var(--accent-cyan, #33ffb2);
		text-decoration: none;
		font-size: 0.85rem;
		transition:
			background 0.15s,
			color 0.15s,
			border-color 0.15s;
	}
	.artifact-btn:hover {
		background: var(--accent-cyan, #33ffb2);
		color: var(--bg-dark, #0a1c19);
	}
	.artifact-btn.primary {
		background: rgba(51, 255, 178, 0.14);
		border-color: var(--accent-cyan, #33ffb2);
		font-weight: 600;
	}
	.artifact-btn.subtle {
		border-color: rgba(255, 255, 255, 0.25);
		color: rgba(255, 255, 255, 0.8);
	}
	.artifact-btn.subtle:hover {
		background: rgba(255, 255, 255, 0.12);
		color: #fff;
		border-color: rgba(255, 255, 255, 0.45);
	}
</style>
