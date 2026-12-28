<script lang="ts">
	import { onMount, onDestroy } from 'svelte';

	let { size = 160 }: { size?: number } = $props();

	let globeCanvas = $state<HTMLCanvasElement | undefined>(undefined);
	let globeAnimationId: number | undefined;
	const PERSPECTIVE = 2.4;

	function project(x: number, y: number, z: number, rotY: number) {
		const cos = Math.cos(rotY);
		const sin = Math.sin(rotY);
		const xr = x * cos - z * sin;
		const zr = x * sin + z * cos;
		const k = ((size / 2) * (PERSPECTIVE - 1)) / (PERSPECTIVE + zr);
		return {
			sx: size / 2 + xr * k,
			sy: size / 2 - y * k
		};
	}

	function drawGlobe(ctx: CanvasRenderingContext2D, t: number) {
		const rotY = t * 0.00035;
		ctx.clearRect(0, 0, size, size);

		const latSteps = 9;
		const lonSteps = 12;
		const strokeColor = 'rgba(51, 255, 178, 0.85)';

		for (let i = 1; i < latSteps; i++) {
			const phi = (Math.PI * i) / latSteps;
			const r = Math.sin(phi);
			const y = Math.cos(phi);
			ctx.beginPath();
			let first = true;
			for (let j = 0; j <= lonSteps; j++) {
				const theta = (2 * Math.PI * j) / lonSteps;
				const { sx, sy } = project(r * Math.cos(theta), y, r * Math.sin(theta), rotY);
				if (first) {
					ctx.moveTo(sx, sy);
					first = false;
				} else {
					ctx.lineTo(sx, sy);
				}
			}
			ctx.strokeStyle = strokeColor;
			ctx.lineWidth = 1;
			ctx.stroke();
		}

		for (let j = 0; j < lonSteps; j++) {
			const theta = (2 * Math.PI * j) / lonSteps;
			ctx.beginPath();
			let first = true;
			for (let i = 0; i <= latSteps; i++) {
				const phi = (Math.PI * i) / latSteps;
				const r = Math.sin(phi);
				const y = Math.cos(phi);
				const { sx, sy } = project(r * Math.cos(theta), y, r * Math.sin(theta), rotY);
				if (first) {
					ctx.moveTo(sx, sy);
					first = false;
				} else {
					ctx.lineTo(sx, sy);
				}
			}
			ctx.strokeStyle = strokeColor;
			ctx.lineWidth = 1;
			ctx.stroke();
		}
	}

	function tick(t: number) {
		if (!globeCanvas) return;
		const ctx = globeCanvas.getContext('2d');
		if (!ctx) return;
		drawGlobe(ctx, t);
		globeAnimationId = requestAnimationFrame(tick);
	}

	onMount(() => {
		if (globeCanvas) {
			globeCanvas.width = size;
			globeCanvas.height = size;
			globeAnimationId = requestAnimationFrame(tick);
		}
	});

	onDestroy(() => {
		if (globeAnimationId) cancelAnimationFrame(globeAnimationId);
	});
</script>

<canvas
	bind:this={globeCanvas}
	class="globe-canvas"
	width={size}
	height={size}
	aria-hidden="true"
></canvas>

<style>
	.globe-canvas {
		display: block;
		max-width: 100%;
		height: auto;
		filter: drop-shadow(0 0 8px rgba(51, 255, 178, 0.3));
	}
</style>
