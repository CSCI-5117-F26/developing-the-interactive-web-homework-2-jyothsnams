<script lang="ts">
	import { enhance } from '$app/forms';
	import CategoryTabs from '#lib/components/CategoryTabs.svelte';
	import TaskItem from '#lib/components/TaskItem.svelte';

	let { data, form } = $props();

	let addingCategory = $state(false);

	function confirmDelete({ cancel }: { cancel: () => void }) {
		const ok = confirm(`Delete "${data.current?.name}"? Its tasks will stay in All.`);
		if (!ok) cancel();
	}
</script>

<header class="page-header">
	<div>
		<h1>{data.current ? `${data.current.name} Tasks` : 'My Tasks'}</h1>
		<p class="subtitle">
			{data.current
				? `Tasks in the ${data.current.name} category.`
				: "Everything that's still on your mind."}
		</p>
	</div>

	{#if data.current}
		<form method="POST" action="?/deleteCategory" use:enhance={confirmDelete}>
			<input type="hidden" name="id" value={data.current.id} />
			<button class="pure-button button-danger button-small">Delete Category</button>
		</form>
	{:else}
		<button
			class="pure-button button-outline button-small"
			onclick={() => (addingCategory = !addingCategory)}
		>
			+ New Category
		</button>
	{/if}
</header>

{#if addingCategory && !data.current}
	<form class="pure-form add-row" method="POST" action="?/createCategory" use:enhance>
		<input type="text" name="name" placeholder="Category name, e.g. Work" maxlength="30" />
		<button class="pure-button pure-button-primary">Create</button>
	</form>
{/if}

{#if form?.categoryError}
	<p class="error">{form.categoryError}</p>
{/if}

<CategoryTabs categories={data.categories} current={data.current} base="/todos" />

<form class="pure-form add-row" method="POST" action="?/create" use:enhance>
	<input
		type="text"
		name="text"
		autocomplete="off"
		placeholder={data.current ? `Add a task to ${data.current.name}...` : 'Add a new task...'}
	/>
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

{#if data.current}
	<a class="back-link" href="/todos">&larr; Back to All Tasks</a>
	&nbsp;&middot;&nbsp;
	<a class="back-link" href="/done/{encodeURIComponent(data.current.name)}">
		Completed in {data.current.name} &rarr;
	</a>
{:else}
	<a class="back-link" href="/done">View completed tasks &rarr;</a>
{/if}