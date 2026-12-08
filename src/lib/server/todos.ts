import { ObjectId } from 'mongodb';
import { db } from './db.ts';
import type { CategoryInfo } from './categories.ts';

export type Todo = {
	_id?: ObjectId;
	userId: string;
	text: string;
	done: boolean;
	createdAt: Date;
	doneAt: Date | null;
	categoryId: ObjectId | null;
};

export const todos = db.collection<Todo>('todos');

export function toObjectId(id: unknown) {
	if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) return null;
	return new ObjectId(id);
}

export function toPlain(todo: Todo, categoryList: CategoryInfo[] = []) {
	const categoryId = todo.categoryId?.toString() ?? null;
	const category = categoryList.find((c) => c.id === categoryId) ?? null;

	return {
		id: todo._id!.toString(),
		text: todo.text,
		done: todo.done,
		categoryId: category ? category.id : null,
		category
	};
}

export async function markDone(userId: string, id: unknown) {
	const _id = toObjectId(id);
	if (!_id) return;

	await todos.updateOne({ _id, userId }, { $set: { done: true, doneAt: new Date() } });
}