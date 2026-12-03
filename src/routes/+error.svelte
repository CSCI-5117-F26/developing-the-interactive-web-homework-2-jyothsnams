<script lang="ts">
	import { page } from '$app/state';
	import NotFound from '#lib/components/NotFound.svelte';
</script>

{#if page.status === 404}
	<NotFound loggedIn={Boolean(page.data.loggedIn)} />
{:else}
	<section class="not-found">
		<p class="code">{page.status}</p>
		<h1>Oops, Something went wrong</h1>
		<p>{page.error?.message}</p>
		<a class="pure-button pure-button-primary" href="/todos">Back to Tasks</a>
	</section>
{/if}
