import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// hooks.server.ts already guarantees someone is logged in here
	return { userName: locals.user!.name };
};