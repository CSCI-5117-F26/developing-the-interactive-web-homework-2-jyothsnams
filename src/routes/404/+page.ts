import { error } from '@sveltejs/kit';

// /404 shows the same page as any unknown URL
export function load() {
	error(404, 'Not found');
}