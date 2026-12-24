<script>
	let { links = [] } = $props();
</script>

<div>
	<ul>
		{#each links as { name, url } (url)}
			<li>
				<a href={url}>{name}</a>
			</li>
		{/each}
	</ul>
</div>

<style>
	div {
		container-type: inline-size;
		font-size: var(--font-size-small);
	}

	ul {
		display: flex;
		flex-direction: column;
		flex-wrap: wrap;
		list-style-type: none;
		padding: 0;
		row-gap: calc(var(--line-height) / 4);

		li {
			display: flex;
			align-items: center;
		}
	}

	@container (width > 30ch) {
		ul {
			flex-direction: row;

			li:not(:first-child)::before {
				color: var(--border-color);
				content: '|';
				display: inline-flex;
				padding-inline: var(--inline-spacing);
			}
		}
	}
</style>
