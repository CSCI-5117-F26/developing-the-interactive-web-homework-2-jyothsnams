<script lang="ts">
	import { enhance } from '$app/forms';

	let { data, form } = $props();
</script>

<header class="page-header">
	<h1>Edit Task</h1>
</header>

<form
	class="pure-form edit-form"
	method="POST"
	action="?/save"
	use:enhance={() => {
		return ({ update }) => update({ reset: false });
	}}
>
	<textarea name="text" value={data.todo.text}></textarea>

	<div class="field-row">
		<label for="category">Category:</label>
		<select id="category" name="categoryId">
			<option value="" selected={!data.todo.categoryId}>No category</option>
			{#each data.categories as category (category.id)}
				<option value={category.id} selected={category.id === data.todo.categoryId}>
					{category.name}
				</option>
			{/each}
		</select>
	</div>

	<label class="checkbox-label">
		<input type="checkbox" name="done" checked={data.todo.done} />
		Mark as done
	</label>

	{#if form?.error}
		<p class="error">{form.error}</p>
	{:else if form?.saved}
		<p class="subtitle">Saved.</p>
	{/if}

	<div class="button-row">
		<button class="pure-button pure-button-primary">Save Changes</button>
		<a class="pure-button button-outline" href="/todos">Back to Tasks</a>
	</div>
</form>