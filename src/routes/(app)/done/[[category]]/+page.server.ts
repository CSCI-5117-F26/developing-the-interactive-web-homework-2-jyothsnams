import type { PageServerLoad } from './$types';
import { todos, toPlain } from '#lib/server/todos.ts';

export const load: PageServerLoad = async ({ locals }) => {
	const list = await todos
		.find({ userId: locals.user!.id, done: true })
		.sort({ createdAt: -1 })
		.toArray();

	return { todos: list.map(toPlain) };
};