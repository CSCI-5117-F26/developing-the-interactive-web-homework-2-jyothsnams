import { MongoClient } from 'mongodb';
import { attachDatabasePool } from '@vercel/functions';
import { MONGODB_URI } from '$app/env/private';

// One shared client for the whole server, reused across requests.
export const client = new MongoClient(MONGODB_URI);

// On Vercel, lets idle connections close cleanly when a function is suspended.
attachDatabasePool(client);

// All BrainDump data lives in the "braindump" database.
export const db = client.db('braindump');