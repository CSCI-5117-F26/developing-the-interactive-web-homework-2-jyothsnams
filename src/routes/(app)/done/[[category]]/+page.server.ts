import { ObjectId } from 'mongodb';
import type { PageServerLoad } from './$types';
import { todos, toPlain } from '#lib/server/todos.ts';
import { categoryFromUrl, listCategories } from '#lib/server/categories.ts';

export const load: PageServerLoad = async ({ locals, params }) => {
	const userId = locals.user!.id;
	const categoryList = await listCategories(userId);
	const current = categoryFromUrl(categoryList, params.category);

	const filter = current
		? { userId, done: true, categoryId: new ObjectId(current.id) }
		: { userId, done: true };

	const list = await todos.find(filter).sort({ createdAt: -1 }).toArray();

	return {
		categories: categoryList,
		current,
		todos: list.map((t) => toPlain(t, categoryList))
	};
};