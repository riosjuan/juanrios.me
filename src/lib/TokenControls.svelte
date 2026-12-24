<script>
	import { onMount } from 'svelte';
	import { contrastRatio, toRgb } from '../utilities';
	import { setHue, theme } from './theme.svelte.js';

	const TOKENS = [
		{ name: 'accent', property: '--accent' },
		{ name: 'text', property: '--text-primary' },
		{ name: 'text-secondary', property: '--text-secondary' }
	];

	let typeScale = $state(1);
	let density = $state(1);
	let openingHue = $state(0);
	let swatches = $state([]);
	let readings = $state([]);
	/** @type {HTMLElement | undefined} */
	let panel = $state();

	const ready = $derived(theme.mode !== undefined);

	const setToken = (property, value) =>
		document.documentElement.style.setProperty(property, String(value));

	const reset = () => {
		typeScale = 1;
		density = 1;
		setHue(openingHue, { picked: false });
	};

	const grade = (ratio) => {
		if (ratio >= 7) return 'AAA';
		if (ratio >= 4.5) return 'AA';
		return 'Below AA';
	};

	onMount(() => {
		openingHue = theme.hue;
	});

	$effect(() => setToken('--type-scale', typeScale));
	$effect(() => setToken('--density', density));

	// Measure the rendered colors, so the ratios describe what is on screen.
	$effect(() => {
		if (!panel || !theme.mode || !Number.isFinite(theme.hue)) return;

		const background = toRgb(getComputedStyle(panel).backgroundColor);
		readings = swatches.map((swatch) => {
			const ratio = contrastRatio(toRgb(getComputedStyle(swatch).backgroundColor), background);
			// Round down: a ratio should never look like it passes when it doesn't.
			return { ratio: (Math.floor(ratio * 10) / 10).toFixed(1), grade: grade(ratio) };
		});
	});
</script>

<div
	class="panel"
	class:pending={!ready}
	role="group"
	aria-labelledby="token-controls-title"
	bind:this={panel}
>
	<div class="heading">
		<p id="token-controls-title">Tune this page</p>
		<button type="button" onclick={reset}>Reset</button>
	</div>

	<div class="control">
		<label for="token-hue">Hue</label>
		<span class="value" aria-hidden="true">{theme.hue}°</span>
		<input
			id="token-hue"
			class="hue"
			type="range"
			min="0"
			max="359"
			value={theme.hue}
			aria-valuetext={`${theme.hue} degrees`}
			oninput={(event) => setHue(event.currentTarget.valueAsNumber)}
		/>
	</div>

	<div class="control">
		<label for="token-type-scale">Type scale</label>
		<span class="value" aria-hidden="true">{typeScale.toFixed(2)}×</span>
		<input
			id="token-type-scale"
			type="range"
			min="0.8"
			max="1.3"
			step="0.05"
			bind:value={typeScale}
		/>
	</div>

	<div class="control">
		<label for="token-density">Spacing</label>
		<span class="value" aria-hidden="true">{density.toFixed(1)}×</span>
		<input id="token-density" type="range" min="0.5" max="1.5" step="0.1" bind:value={density} />
	</div>

	<table>
		<caption>Contrast on background</caption>
		<tbody>
			{#each TOKENS as { name, property }, index (name)}
				<tr>
					<th scope="row">
						<span
							class="swatch"
							style:background-color={`var(${property})`}
							bind:this={swatches[index]}
						></span>
						{name}
					</th>
					<td>{readings[index]?.ratio ?? '–'}</td>
					<td>{readings[index]?.grade ?? '–'}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	/* Internal spacing is fixed so controls don't move while they are being dragged. */
	.panel {
		background-color: var(--background-primary);
		border: 1px solid var(--border-color);
		border-radius: 0.5rem;
		display: grid;
		font-size: var(--font-size-small);
		line-height: 1.4;
		padding: 1.25rem;
		row-gap: 0.75rem;
	}

	/* Hold the space until the opening hue is known. */
	.pending {
		visibility: hidden;
	}

	@media (scripting: none) {
		.panel {
			display: none;
		}
	}

	.heading {
		align-items: baseline;
		display: flex;
		justify-content: space-between;

		p {
			color: var(--text-strong);
			font-size: inherit;
			font-weight: var(--font-weight-medium);
			line-height: inherit;
			margin: 0;
		}
	}

	button {
		background: transparent;
		color: var(--accent);
		cursor: pointer;
		padding-block: 0.25rem;
		text-decoration: underline;

		@media (any-hover: hover) {
			&:hover {
				color: var(--text-strong);
			}
		}
	}

	.control {
		display: grid;
		grid-template-columns: 1fr auto;
	}

	.value,
	td {
		font-variant-numeric: tabular-nums;
	}

	.value {
		color: var(--text-secondary);
	}

	input {
		--thumb-size: 1.25rem;
		--track-size: 0.375rem;
		--track: var(--text-secondary);

		appearance: none;
		background: transparent;
		block-size: 2rem;
		cursor: pointer;
		grid-column: 1 / -1;
		inline-size: 100%;

		&:focus-visible {
			border-radius: var(--border-radius);
			outline: 2px solid var(--accent);
			outline-offset: -2px;
		}
	}

	.hue {
		--track: linear-gradient(
			to right in oklch,
			oklch(60% 0.15 0),
			oklch(60% 0.15 60),
			oklch(60% 0.15 120),
			oklch(60% 0.15 180),
			oklch(60% 0.15 240),
			oklch(60% 0.15 300),
			oklch(60% 0.15 359)
		);
	}

	/* Vendor pseudo-elements need separate rules: an unknown one drops the whole selector list. */
	input::-webkit-slider-runnable-track {
		background: var(--track);
		block-size: var(--track-size);
		border-radius: 1rem;
	}

	input::-moz-range-track {
		background: var(--track);
		block-size: var(--track-size);
		border-radius: 1rem;
	}

	input::-webkit-slider-thumb {
		appearance: none;
		background: var(--accent);
		block-size: var(--thumb-size);
		border: 3px solid var(--background-primary);
		border-radius: 50%;
		box-sizing: border-box;
		inline-size: var(--thumb-size);
		margin-block-start: calc((var(--track-size) - var(--thumb-size)) / 2);
	}

	input::-moz-range-thumb {
		background: var(--accent);
		block-size: var(--thumb-size);
		border: 3px solid var(--background-primary);
		border-radius: 50%;
		box-sizing: border-box;
		inline-size: var(--thumb-size);
	}

	@media (forced-colors: active) {
		input {
			--track: CanvasText;

			forced-color-adjust: none;
		}

		input::-webkit-slider-thumb {
			background: Highlight;
			border-color: Canvas;
		}

		input::-moz-range-thumb {
			background: Highlight;
			border-color: Canvas;
		}
	}

	table {
		border-block-start: 1px solid var(--border-color);
		inline-size: 100%;
	}

	caption {
		color: var(--text-secondary);
		padding-block-end: 0.5rem;
		text-align: start;
	}

	th,
	td {
		padding-block-start: 0.375rem;
		text-align: end;
	}

	th {
		text-align: start;
	}

	.swatch {
		border-radius: 50%;
		display: inline-block;
		block-size: 0.75em;
		inline-size: 0.75em;
		margin-inline-end: 0.25em;
	}
</style>
