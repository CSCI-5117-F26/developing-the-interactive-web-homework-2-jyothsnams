<script lang="ts">
	import { page } from '$app/state';
	import LogoutButton from '#lib/components/LogoutButton.svelte';

	let path = $derived(page.url.pathname);
</script>

<aside class="sidebar">
	<a class="brand" href="/todos">🧠 BrainDump</a>

	<nav>
		<a href="/todos" class:active={path.startsWith('/todos') || path.startsWith('/todo/')}>
			All Tasks
		</a>
		<a href="/done" class:active={path.startsWith('/done')}>Completed</a>
	</nav>

	<hr />
	<LogoutButton />
</aside>
