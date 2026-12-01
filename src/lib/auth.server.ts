import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import {
	BETTER_AUTH_SECRET,
	BETTER_AUTH_URL,
	GITHUB_CLIENT_ID,
	GITHUB_CLIENT_SECRET
} from '$app/env/private';
import { client, db } from '#lib/mongo.server.ts';

export const auth = betterAuth({
	secret: BETTER_AUTH_SECRET,
	baseURL: BETTER_AUTH_URL,

	// Users and sessions are stored in MongoDB (collections: user, session, account)
	database: mongodbAdapter(db, { client }),

	// Single sign-on with GitHub
	socialProviders: {
		github: {
			clientId: GITHUB_CLIENT_ID,
			clientSecret: GITHUB_CLIENT_SECRET
		}
	},

	// Lets Better Auth set cookies from SvelteKit (must be the last plugin)
	plugins: [sveltekitCookies(getRequestEvent)]
});