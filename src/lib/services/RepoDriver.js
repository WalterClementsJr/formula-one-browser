import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = join(__dirname, '../../../resources/f1db.db');

export async function getAll() {
	const db = new Database(dbPath, {
		readonly: true,
		verbose: console.log
	});
	const stmt = db.prepare('SELECT * FROM driver');
	let res = stmt.all();
	return res;
}
