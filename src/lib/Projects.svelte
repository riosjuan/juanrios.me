<script>
	import ProjectLinks from './ProjectLinks.svelte';

	let { projects } = $props();

	const getYear = (date) => {
		const year = new Date(date).getUTCFullYear();
		return Number.isNaN(year) ? '' : String(year);
	};
</script>

<ul>
	{#each projects as { slug, name, url, date, role, links } (slug)}
		{@const year = getYear(date)}
		<li>
			<div class="row">
				<p class="year">
					{#if year}<time datetime={year}>{year}</time>{/if}
				</p>
				<h3><a href={url}>{name}</a></h3>
				<div class="details">
					{#if role}<p>{role}</p>{/if}
					{#if links}<ProjectLinks {links} />{/if}
				</div>
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		border-block-end: 1px solid var(--border-color);
		list-style: none;
		margin: 0;
		padding: 0;
	}

	li {
		border-block-start: 1px solid var(--border-color);
		container-type: inline-size;
	}

	.row {
		align-items: baseline;
		column-gap: 1.5rem;
		display: grid;
		grid-template-columns: 3rem minmax(0, 1fr);
		padding-block: calc(1rem * var(--density));
		row-gap: 0.25rem;
	}

	.details {
		display: grid;
		grid-column: 2;
		row-gap: 0.5rem;
	}

	p {
		margin: 0;
	}

	.year {
		color: var(--text-secondary);
		font-size: var(--font-size-small);
		font-variant-numeric: tabular-nums;
	}

	h3 {
		font-size: calc(var(--font-size-medium) * var(--type-scale));
	}

	.details p {
		color: var(--text-secondary);
		font-size: var(--font-size-small);
	}

	a {
		color: var(--accent);

		&:hover {
			color: var(--text-strong);
		}
	}

	@container (width > 40rem) {
		.row {
			grid-template-columns: 3rem minmax(0, 1fr) minmax(0, 1.25fr);
		}

		.details {
			grid-column: 3;
		}
	}
</style>
