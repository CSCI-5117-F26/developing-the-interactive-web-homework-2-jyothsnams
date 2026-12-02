<script lang="ts">
	import { goto } from '$app/navigation';
	import { authClient } from '#lib/auth-client.ts';

	async function logOut() {
		await authClient.signOut();
		await goto('/');
	}
</script>

<button class="pure-menu-link logout" onclick={logOut}>Logout</button>