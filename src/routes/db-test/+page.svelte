<script lang="ts">
	let { data } = $props();
</script>

<h1>Database test</h1>
<p>Connected: {data.connected ? 'yes ✅' : 'no ❌'}</p>
<p>Thoughts stored: {data.thoughtCount}</p>