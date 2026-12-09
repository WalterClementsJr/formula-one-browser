import { resolve } from 'node:path';
import Database from 'better-sqlite3';

const DB_PATH = resolve(process.cwd(), 'resources/f1db.db');

const DB = new Database(DB_PATH, {
	readonly: true,
	verbose: console.log
});

export { DB };
