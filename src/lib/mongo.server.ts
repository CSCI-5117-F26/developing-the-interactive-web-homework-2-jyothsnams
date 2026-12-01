import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import { MONGODB_URI } from '$app/env/private';

export const client = new MongoClient(MONGODB_URI);

attachDatabasePool(client);

export const db = client.db('braindump');