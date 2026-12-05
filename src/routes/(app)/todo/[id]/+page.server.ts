import { error, fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { todos, toObjectId, toPlain } from '#lib/server/todos.ts';
import { listCategories } from '#lib/server/categories.ts';

export const load: PageServerLoad = async ({ params, locals }) => {
	const userId = locals.user!.id;
	const _id = toObjectId(params.id);
	const todo = _id && (await todos.findOne({ _id, userId }));

	// a bad id and someone else's item both look like "not found"
	if (!todo) error(404, 'Not found');

	const categoryList = await listCategories(userId);

	return { todo: toPlain(todo, categoryList), categories: categoryList };
};

export const actions: Actions = {
	save: async ({ params, request, locals }) => {
		const userId = locals.user!.id;
		const _id = toObjectId(params.id);
		if (!_id) error(404, 'Not found');

		const form = await request.formData();
		const text = String(form.get('text') ?? '').trim();
		const done = form.get('done') === 'on';

		if (!text) {
			return fail(400, { error: "The task can't be empty." });
		}

		// only accept one of this user's own categories
		const categoryList = await listCategories(userId);
		const picked = String(form.get('categoryId') ?? '');
		const categoryId = categoryList.some((c) => c.id === picked) ? toObjectId(picked) : null;

		await todos.updateOne(
			{ _id, userId },
			{ $set: { text, done, doneAt: done ? new Date() : null, categoryId } }
		);

		return { saved: true };
	}
};