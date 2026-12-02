import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { markDone, todos, toPlain } from '#lib/server/todos.ts';

export const load: PageServerLoad = async ({ locals }) => {
	const list = await todos
		.find({ userId: locals.user!.id, done: false })
		.sort({ createdAt: -1 })
		.toArray();

	return { todos: list.map(toPlain) };
};

export const actions: Actions = {
	create: async ({ request, locals }) => {
		const form = await request.formData();
		const text = String(form.get('text') ?? '').trim();

		if (!text) {
			return fail(400, { error: 'Type something first.' });
		}

		await todos.insertOne({
			userId: locals.user!.id,
			text,
			done: false,
			createdAt: new Date(),
			doneAt: null,
			categoryId: null
		});
	},

	complete: async ({ request, locals }) => {
		const form = await request.formData();
		await markDone(locals.user!.id, form.get('id'));
	}
};