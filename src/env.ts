import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {
		description: 'MongoDB Atlas connection string'
	},
	BETTER_AUTH_SECRET: {
		description: 'Random secret Better Auth uses to sign session cookies'
	},
	BETTER_AUTH_URL: {
		description: 'Base URL of the app, e.g. http://localhost:5173'
	},
	GITHUB_CLIENT_ID: {
		description: 'Client ID of the GitHub OAuth app'
	},
	GITHUB_CLIENT_SECRET: {
		description: 'Client secret of the GitHub OAuth app'
	}
});