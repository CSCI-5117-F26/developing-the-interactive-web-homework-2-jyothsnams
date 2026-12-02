import { ObjectId } from 'mongodb';
import { db } from './db.ts';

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

// ids come in from the URL or a form as plain strings
export function toObjectId(id: unknown) {
	if (typeof id !== 'string' || !/^[a-f\d]{24}$/i.test(id)) return null;
	return new ObjectId(id);
}

// ObjectIds and Dates can't be sent to the browser as-is
export function toPlain(todo: Todo) {
	return {
		id: todo._id!.toString(),
		text: todo.text,
		done: todo.done
	};
}

// userId in the filter means nobody can touch someone else's items
export async function markDone(userId: string, id: unknown) {
	const _id = toObjectId(id);
	if (!_id) return;

	await todos.updateOne({ _id, userId }, { $set: { done: true, doneAt: new Date() } });
}