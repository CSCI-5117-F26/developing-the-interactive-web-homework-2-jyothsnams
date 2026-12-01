import { createAuthClient } from 'better-auth/svelte';

// Used in the browser for "Sign in with GitHub" and "Log out"
export const authClient = createAuthClient();