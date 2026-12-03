<script lang="ts">
	import { page } from '$app/state';
	import LogoutButton from './LogoutButton.svelte';

	let path = $derived(page.url.pathname);
	let onTodos = $derived(path.startsWith('/todos') || path.startsWith('/todo/'));
	let onDone = $derived(path.startsWith('/done'));
</script>

<aside class="sidebar">
	<a class="brand" href="/todos">BrainDump</a>

	<nav class="pure-menu">
		<ul class="pure-menu-list">
			<li class="pure-menu-item" class:pure-menu-selected={onTodos}>
				<a class="pure-menu-link" href="/todos">View All Tasks</a>
			</li>
			<li class="pure-menu-item" class:pure-menu-selected={onDone}>
				<a class="pure-menu-link" href="/done">Completed</a>
			</li>
		</ul>
	</nav>

	<hr />
	<LogoutButton />
</aside>