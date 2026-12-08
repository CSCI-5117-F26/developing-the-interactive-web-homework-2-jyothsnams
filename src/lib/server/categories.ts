import { error } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { db } from './db.ts';

export type Category = {
	_id?: ObjectId;
	userId: string;
	name: string;
	createdAt: Date;
};

export type CategoryInfo = {
	id: string;
	name: string;
	color: number; 
};

export const categories = db.collection<Category>('categories');

export async function listCategories(userId: string): Promise<CategoryInfo[]> {
	const list = await categories.find({ userId }).sort({ createdAt: 1 }).toArray();

	return list.map((c, i) => ({ id: c._id!.toString(), name: c.name, color: i % 4 }));
}

export function categoryFromUrl(list: CategoryInfo[], name: string | undefined) {
	if (name === undefined) return null;

	const found = list.find((c) => c.name === name);
	if (!found) error(404, 'Not found');

	return found;
}