<script lang="ts">
	import Sidebar from '#lib/components/Sidebar.svelte';

	let { children } = $props();
</script>

<div class="app-shell">
	<Sidebar />
	<main class="main">
		{@render children()}
	</main>
</div>
