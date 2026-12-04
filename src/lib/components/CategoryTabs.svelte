<script lang="ts">
	type Props = {
		categories: { id: string; name: string }[];
		current: { id: string } | null;
		base: '/todos' | '/done';
	};

	let { categories, current, base }: Props = $props();
</script>

<nav class="pure-menu pure-menu-horizontal tabs">
	<ul class="pure-menu-list">
		<li class="pure-menu-item" class:pure-menu-selected={!current}>
			<a class="pure-menu-link" href={base}>All</a>
		</li>
		{#each categories as category (category.id)}
			<li class="pure-menu-item" class:pure-menu-selected={current?.id === category.id}>
				<a class="pure-menu-link" href="{base}/{encodeURIComponent(category.name)}">
					{category.name}
				</a>
			</li>
		{/each}
	</ul>
</nav>