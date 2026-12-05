<script lang="ts">
	import CategoryTabs from '#lib/components/CategoryTabs.svelte';
	import TaskItem from '#lib/components/TaskItem.svelte';

	let { data } = $props();
</script>

<header class="page-header">
	<div>
		<h1>{data.current ? `Completed in ${data.current.name}` : 'Completed Tasks'}</h1>
		<p class="subtitle">Things you've already cleared out of your head.</p>
	</div>
</header>

<CategoryTabs categories={data.categories} current={data.current} base="/done" />

{#if data.todos.length > 0}
	<ul class="task-list">
		{#each data.todos as todo (todo.id)}
			<TaskItem {todo} />
		{/each}
	</ul>
{:else}
	<p class="empty">Nothing finished here yet.</p>
{/if}

<a class="back-link" href="/todos">&larr; Back to Tasks</a>