<script lang="ts">
	import { enhance } from '$app/forms';
	import TaskItem from '#lib/components/TaskItem.svelte';

	let { data, form } = $props();
</script>

<header class="page-header">
	<div>
		<h1>My Tasks</h1>
		<p class="subtitle">Everything that's still on your mind.</p>
	</div>
</header>

<form class="pure-form add-row" method="POST" action="?/create" use:enhance>
	<input type="text" name="text" placeholder="Add a new task..." autocomplete="off" />
	<button class="pure-button pure-button-primary">Add</button>
</form>

{#if form?.error}
	<p class="error">{form.error}</p>
{/if}

{#if data.todos.length > 0}
	<ul class="task-list">
		{#each data.todos as todo (todo.id)}
			<TaskItem {todo} />
		{/each}
	</ul>
{:else}
	<p class="empty">Nothing here yet. Add the first thing on your mind.</p>
{/if}

<a class="back-link" href="/done">View completed tasks &rarr;</a>