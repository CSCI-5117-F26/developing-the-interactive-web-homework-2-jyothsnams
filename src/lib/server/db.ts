import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import { MONGODB_URI } from '$app/env/private';

// reuse one client across requests
export const client = new MongoClient(MONGODB_URI);

// lets Vercel close idle connections when a function goes to sleep
attachDatabasePool(client);

export const db = client.db('braindump');