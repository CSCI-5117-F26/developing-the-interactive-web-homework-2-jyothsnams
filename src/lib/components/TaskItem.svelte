<script lang="ts">
	import { enhance } from '$app/forms';

	type Props = {
		todo: {
			id: string;
			text: string;
			done: boolean;
			category: { name: string; color: number } | null;
		};
	};

	let { todo }: Props = $props();
</script>

<li class="task-item" class:done={todo.done}>
	{#if todo.done}
		<span class="task-check checked" title="Done">✓</span>
	{:else}
		<form method="POST" action="?/complete" use:enhance>
			<input type="hidden" name="id" value={todo.id} />
			<button class="task-check" title="Mark as done" aria-label="Mark as done"></button>
		</form>
	{/if}

	<a class="task-text" href="/todo/{todo.id}">{todo.text}</a>

	{#if todo.category}
		<span class="badge c{todo.category.color}">{todo.category.name}</span>
	{/if}
</li>