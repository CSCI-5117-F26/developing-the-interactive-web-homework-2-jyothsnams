import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { todos, toObjectId, toPlain } from '#lib/server/todos.ts';

export const load: PageServerLoad = async ({ params, locals }) => {
	const _id = toObjectId(params.id);
	const todo = _id && (await todos.findOne({ _id, userId: locals.user!.id }));

	// a bad id and someone else's item both look like "not found"
	if (!todo) error(404, 'Not found');

	return { todo: toPlain(todo) };
};

export const actions: Actions = {
	save: async ({ params, request, locals }) => {
		const _id = toObjectId(params.id);
		if (!_id) error(404, 'Not found');

		const form = await request.formData();
		const text = String(form.get('text') ?? '').trim();
		const done = form.get('done') === 'on';

		if (!text) {
			return fail(400, { error: "The task can't be empty." });
		}

		await todos.updateOne(
			{ _id, userId: locals.user!.id },
			{ $set: { text, done, doneAt: done ? new Date() : null } }
		);

		return { saved: true };
	}
};