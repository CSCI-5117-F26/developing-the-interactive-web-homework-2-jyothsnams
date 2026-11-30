import type { PageServerLoad } from './$types';
import { db } from '#lib/mongo.server.ts';

export const load: PageServerLoad = async () => {
	const ping = await db.command({ ping: 1 });
	const thoughtCount = await db.collection('thoughts').countDocuments();

	return {
		connected: ping.ok === 1,
		thoughtCount
	};
};