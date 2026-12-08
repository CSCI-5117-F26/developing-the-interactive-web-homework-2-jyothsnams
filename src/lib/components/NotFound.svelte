<script lang="ts">
	import Sidebar from './Sidebar.svelte';

	let { loggedIn }: { loggedIn: boolean } = $props();
</script>

{#snippet message()}
	<section class="not-found">
		<p class="code">404</p>
		<h1>Page Not Found</h1>
		<p>This page doesn't exist. Try Again</p>
		<a class="pure-button pure-button-primary" href="/todos">Go Back to Tasks</a>
	</section>
{/snippet}

{#if loggedIn}
	<div class="app-shell">
		<Sidebar />
		<main class="main">{@render message()}</main>
	</div>
{:else}
	{@render message()}
{/if}