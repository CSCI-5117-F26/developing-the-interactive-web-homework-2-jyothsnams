import type { LayoutServerLoad } from './$types';

// lets pages outside (app), like the 404 page, know if someone is signed in
export const load: LayoutServerLoad = async ({ locals }) => {
	return { loggedIn: Boolean(locals.user) };
};