// See https://svelte.dev/docs/kit/types#app.d.ts
import type { auth } from '#lib/auth.server.ts';

type SessionData = typeof auth.$Infer.Session;

declare global {
	namespace App {
		interface Locals {
			user: SessionData['user'] | null;
			session: SessionData['session'] | null;
		}
	}
}

export {};