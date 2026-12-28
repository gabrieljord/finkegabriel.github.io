<script>
	/** @type {{ content: string }} */
	let { content } = $props();

	/** @param {string} url */
	function isSafeUrl(url) {
		const trimmed = url.trim();
		return (
			trimmed.startsWith('https://') ||
			trimmed.startsWith('http://') ||
			trimmed.startsWith('mailto:') ||
			trimmed.startsWith('/') ||
			trimmed.startsWith('#')
		);
	}

	/**
	 * @typedef {{ type: 'text' | 'bold' | 'italic' | 'code'; value: string } | { type: 'link'; value: string; href: string }} InlineToken
	 */

	/** @param {string} text @returns {InlineToken[]} */
	function parseInline(text) {
		/** @type {InlineToken[]} */
		const tokens = [];
		const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
		let lastIndex = 0;
		for (const match of text.matchAll(pattern)) {
			const idx = match.index ?? 0;
			if (idx > lastIndex) {
				tokens.push({ type: 'text', value: text.slice(lastIndex, idx) });
			}
			const raw = match[0];
			if (raw.startsWith('**') && raw.endsWith('**')) {
				tokens.push({ type: 'bold', value: raw.slice(2, -2) });
			} else if (raw.startsWith('*') && raw.endsWith('*')) {
				tokens.push({ type: 'italic', value: raw.slice(1, -1) });
			} else if (raw.startsWith('`') && raw.endsWith('`')) {
				tokens.push({ type: 'code', value: raw.slice(1, -1) });
			} else if (raw.startsWith('[')) {
				const sep = raw.indexOf('](');
				const label = raw.slice(1, sep);
				const href = raw.slice(sep + 2, -1);
				if (isSafeUrl(href)) {
					tokens.push({ type: 'link', value: label, href });
				} else {
					tokens.push({ type: 'text', value: label });
				}
			}
			lastIndex = idx + raw.length;
		}
		if (lastIndex < text.length) {
			tokens.push({ type: 'text', value: text.slice(lastIndex) });
		}
		return tokens;
	}

	/**
	 * @typedef {{ type: 'h1' | 'h2' | 'h3' | 'p'; text: string } | { type: 'ul'; items: string[] }} Block
	 */

	/** @param {string} source @returns {Block[]} */
	function parseBlocks(source) {
		/** @type {Block[]} */
		const blocks = [];
		const lines = source.split(/\r?\n/);
		/** @type {string[]} */
		let listItems = [];

		const flushList = () => {
			if (listItems.length > 0) {
				blocks.push({ type: 'ul', items: listItems });
				listItems = [];
			}
		};

		for (const rawLine of lines) {
			const line = rawLine.trim();
			if (!line) {
				flushList();
				continue;
			}
			if (line.startsWith('- ') || line.startsWith('* ')) {
				listItems.push(line.slice(2));
				continue;
			}
			flushList();
			if (line.startsWith('### ')) {
				blocks.push({ type: 'h3', text: line.slice(4) });
			} else if (line.startsWith('## ')) {
				blocks.push({ type: 'h2', text: line.slice(3) });
			} else if (line.startsWith('# ')) {
				blocks.push({ type: 'h1', text: line.slice(2) });
			} else {
				blocks.push({ type: 'p', text: line });
			}
		}
		flushList();
		return blocks;
	}

	let blocks = $derived(parseBlocks(content));
</script>

{#snippet inline(/** @type {string} */ text)}
	{#each parseInline(text) as token, idx (idx)}
		{#if token.type === 'bold'}
			<strong>{token.value}</strong>
		{:else if token.type === 'italic'}
			<em>{token.value}</em>
		{:else if token.type === 'code'}
			<code>{token.value}</code>
		{:else if token.type === 'link'}
			<a href={token.href} rel="noopener noreferrer">{token.value}</a>
		{:else}
			{token.value}
		{/if}
	{/each}
{/snippet}

<div class="markdown">
	{#each blocks as block, i (i)}
		{#if block.type === 'h1'}
			<h1>{@render inline(block.text)}</h1>
		{:else if block.type === 'h2'}
			<h2>{@render inline(block.text)}</h2>
		{:else if block.type === 'h3'}
			<h3>{@render inline(block.text)}</h3>
		{:else if block.type === 'ul'}
			<ul>
				{#each block.items as item, j (j)}
					<li>{@render inline(item)}</li>
				{/each}
			</ul>
		{:else}
			<p>{@render inline(block.text)}</p>
		{/if}
	{/each}
</div>

<style>
	.markdown {
		padding: 0.75rem 0;
		font-size: 0.9rem;
		line-height: 1.65;
	}
	.markdown p {
		margin: 0 0 0.85rem;
	}
	.markdown code {
		background: rgba(51, 255, 178, 0.12);
		padding: 0.1rem 0.35rem;
		border-radius: 3px;
		font-size: 0.85em;
	}
	.markdown a {
		color: var(--accent-cyan, #33ffb2);
	}
</style>
