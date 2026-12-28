export type ContentType = 'case-study' | 'note';

export interface ContentMeta {
	slug: string;
	title: string;
	type: ContentType;
	date: string;
	summary: string;
	pinned: boolean;
	demoUrl?: string;
	repoUrl?: string;
	cadRepo?: string;
	glbUrl?: string;
	tags: string[];
}

export interface ContentModule {
	default: import('svelte').Component;
	metadata: Partial<ContentMeta>;
}

const workMetaModules = import.meta.glob<Partial<ContentMeta>>('/src/content/work/*.svx', {
	eager: true,
	query: '?metadata',
	import: 'metadata'
});

const noteMetaModules = import.meta.glob<Partial<ContentMeta>>('/src/content/notes/*.svx', {
	eager: true,
	query: '?metadata',
	import: 'metadata'
});

const workModules = import.meta.glob<ContentModule>('/src/content/work/*.svx');
const noteModules = import.meta.glob<ContentModule>('/src/content/notes/*.svx');

function normalizeMeta(
	raw: Partial<ContentMeta> | undefined,
	fallbackType: ContentType,
	path: string
): ContentMeta {
	const fileSlug = path.split('/').pop()?.replace(/\.svx$/, '') ?? 'untitled';
	const slug = raw?.slug?.trim() || fileSlug;
	return {
		slug,
		title: raw?.title?.trim() || slug,
		type: raw?.type === 'case-study' || raw?.type === 'note' ? raw.type : fallbackType,
		date: raw?.date?.trim() || '',
		summary: raw?.summary?.trim() || '',
		pinned: Boolean(raw?.pinned),
		demoUrl: raw?.demoUrl?.trim() || undefined,
		repoUrl: raw?.repoUrl?.trim() || undefined,
		cadRepo: raw?.cadRepo?.trim() || undefined,
		glbUrl: raw?.glbUrl?.trim() || undefined,
		tags: Array.isArray(raw?.tags) ? raw.tags.map(String) : []
	};
}

function sortByDateDesc(a: ContentMeta, b: ContentMeta): number {
	return b.date.localeCompare(a.date);
}

/** Return all case-study metadata sorted newest first. */
export function getAllWork(): ContentMeta[] {
	return Object.entries(workMetaModules)
		.map(([path, meta]) => normalizeMeta(meta, 'case-study', path))
		.sort(sortByDateDesc);
}

/** Return all build-log note metadata sorted newest first. */
export function getAllNotes(): ContentMeta[] {
	return Object.entries(noteMetaModules)
		.map(([path, meta]) => normalizeMeta(meta, 'note', path))
		.sort(sortByDateDesc);
}

/** Return the single pinned flagship case study (falling back to newest work entry). */
export function getPinnedFlagship(): ContentMeta | null {
	const work = getAllWork();
	return work.find((item) => item.pinned) ?? work[0] ?? null;
}

/** Return the most recent non-pinned case study (fallback when D1 trending is empty). */
export function getLatestNonPinnedWork(excludeSlug?: string): ContentMeta | null {
	const work = getAllWork();
	return work.find((item) => !item.pinned && item.slug !== excludeSlug) ?? null;
}

/** Set of all valid content slugs used to validate telemetry submissions. */
export function getAllowedSlugs(): Set<string> {
	const slugs = new Set<string>();
	for (const item of getAllWork()) slugs.add(item.slug);
	for (const item of getAllNotes()) slugs.add(item.slug);
	return slugs;
}

/** Dynamically load a single `.svx` case study module and normalized metadata. */
export async function loadWorkBySlug(
	slug: string
): Promise<{ meta: ContentMeta; component: import('svelte').Component } | null> {
	for (const [path, raw] of Object.entries(workMetaModules)) {
		const meta = normalizeMeta(raw, 'case-study', path);
		if (meta.slug === slug) {
			const loader = workModules[path];
			if (!loader) return null;
			const mod = await loader();
			return { meta, component: mod.default };
		}
	}
	return null;
}

/** Dynamically load a single `.svx` build-log note module and normalized metadata. */
export async function loadNoteBySlug(
	slug: string
): Promise<{ meta: ContentMeta; component: import('svelte').Component } | null> {
	for (const [path, raw] of Object.entries(noteMetaModules)) {
		const meta = normalizeMeta(raw, 'note', path);
		if (meta.slug === slug) {
			const loader = noteModules[path];
			if (!loader) return null;
			const mod = await loader();
			return { meta, component: mod.default };
		}
	}
	return null;
}
