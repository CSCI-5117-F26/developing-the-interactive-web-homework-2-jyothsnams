import type { auth } from '#lib/server/auth.ts';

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