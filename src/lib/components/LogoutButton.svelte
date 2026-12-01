<script lang="ts">
	import { authClient } from '#lib/auth-client.ts';
	import { goto } from '$app/navigation';

	async function logOut() {
		await authClient.signOut();
		await goto('/');
	}
</script>

<button class="logout" onclick={logOut}>Logout</button>
