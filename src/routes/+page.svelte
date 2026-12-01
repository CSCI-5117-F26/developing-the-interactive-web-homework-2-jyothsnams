<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';

	let loading = $state(false);

	async function signIn() {
		loading = true;
		await authClient.signIn.social({ provider: 'github', callbackURL: '/todos' });
	}
</script>

<h1>BrainDump</h1>
<p>Empty your head. Sort it out later.</p>

<button onclick={signIn} disabled={loading}>
	{loading ? 'Redirecting…' : 'Sign in with GitHub'}
</button>