import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { building } from '$app/env';
import { auth } from '#lib/auth.server.ts';

// Pages that need a logged-in user
const protectedPaths = ['/todos', '/done', '/todo'];

function isProtected(pathname: string) {
	return protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));
}

export const handle: Handle = async ({ event, resolve }) => {
	// 1. Who is logged in? (null if nobody)
	const session = await auth.api.getSession({ headers: event.request.headers });
	event.locals.user = session?.user ?? null;
	event.locals.session = session?.session ?? null;

	// 2. Logged-out users can't open private pages
	if (!event.locals.user && isProtected(event.url.pathname)) {
		redirect(303, '/');
	}

	// 3. Let Better Auth handle its own URLs (/api/auth/...), then render the page
	return svelteKitHandler({ event, resolve, auth, building });
};