<script lang="ts">
	import LogoutButton from '#lib/components/LogoutButton.svelte';

	let { data } = $props();
</script>

<h1>Hi {data.userName}! 🧠</h1>
<p>Your thoughts will appear here.</p>
<LogoutButton />