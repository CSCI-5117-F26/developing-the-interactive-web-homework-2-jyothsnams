<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';

	let loading = $state(false);

	async function signIn() {
		loading = true;
		await authClient.signIn.social({ provider: 'github', callbackURL: '/todos' });
	}
</script>

<section class="splash">
	<h1>BrainDump</h1>
	<p>Get it out of your head. Sort it out later.</p>

	<button class="pure-button pure-button-primary" onclick={signIn} disabled={loading}>
		{loading ? 'Redirecting...' : 'Sign in with GitHub'}
	</button>
</section>