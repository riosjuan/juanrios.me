<script>
	import { onMount } from 'svelte';
	import { removeClass } from '../utilities';
	import { initTheme, theme, THEME, toggleMode } from './theme.svelte.js';
	import IconThemeToggle from './IconThemeToggle.svelte';

	onMount(() => {
		removeClass('js-disabled');
		initTheme();
	});
</script>

<button
	class="js-disabled"
	onclick={toggleMode}
	aria-label="Dark theme"
	aria-pressed={theme.mode === THEME.DARK}
>
	<IconThemeToggle />
</button>

<style>
	button {
		--button-size: 2.5rem;

		align-items: center;
		appearance: none;
		background: transparent;
		block-size: var(--button-size);
		border-radius: 100%;
		border: 0;
		color: var(--accent);
		cursor: pointer;
		display: flex;
		inline-size: var(--button-size);
		justify-content: center;
		outline-offset: -0.5rem;
		padding: 0;

		@media (any-hover: hover) {
			&:hover {
				color: var(--text-strong);
			}
		}
	}

	.js-disabled {
		display: none;
	}
</style>
