import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import type { Actions, PageServerLoad } from './$types';
import { markDone, todos, toObjectId, toPlain } from '#lib/server/todos.ts';
import { categories, categoryFromUrl, listCategories } from '#lib/server/categories.ts';

export const load: PageServerLoad = async ({ locals, params }) => {
	const userId = locals.user!.id;
	const categoryList = await listCategories(userId);
	const current = categoryFromUrl(categoryList, params.category);

	const filter = current
		? { userId, done: false, categoryId: new ObjectId(current.id) }
		: { userId, done: false };

	const list = await todos.find(filter).sort({ createdAt: -1 }).toArray();

	return {
		categories: categoryList,
		current,
		todos: list.map((t) => toPlain(t, categoryList))
	};
};

export const actions: Actions = {
	create: async ({ request, locals, params }) => {
		const userId = locals.user!.id;
		const form = await request.formData();
		const text = String(form.get('text') ?? '').trim();

		if (!text) {
			return fail(400, { error: 'Type something first.' });
		}

		// on /todos/:category the new item goes into that category
		const current = categoryFromUrl(await listCategories(userId), params.category);

		await todos.insertOne({
			userId,
			text,
			done: false,
			createdAt: new Date(),
			doneAt: null,
			categoryId: current ? new ObjectId(current.id) : null
		});
	},

	complete: async ({ request, locals }) => {
		const form = await request.formData();
		await markDone(locals.user!.id, form.get('id'));
	},

	createCategory: async ({ request, locals }) => {
		const userId = locals.user!.id;
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();

		if (!name) return fail(400, { categoryError: 'Give the category a name.' });
		if (name.length > 30) return fail(400, { categoryError: 'Keep it under 30 characters.' });
		if (name.includes('/')) return fail(400, { categoryError: 'Names can\'t contain "/".' });

		const existing = await listCategories(userId);
		if (existing.some((c) => c.name.toLowerCase() === name.toLowerCase())) {
			return fail(400, { categoryError: 'You already have a category with that name.' });
		}

		await categories.insertOne({ userId, name, createdAt: new Date() });
		redirect(303, `/todos/${encodeURIComponent(name)}`);
	},

	deleteCategory: async ({ request, locals }) => {
		const userId = locals.user!.id;
		const form = await request.formData();
		const _id = toObjectId(form.get('id'));
		if (!_id) return fail(400, { categoryError: 'Unknown category.' });

		await categories.deleteOne({ _id, userId });

		// the tasks stay, they just don't belong to a category any more
		await todos.updateMany({ userId, categoryId: _id }, { $set: { categoryId: null } });

		redirect(303, '/todos');
	}
};