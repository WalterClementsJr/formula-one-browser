import { DB_PATH } from '#lib';
import Database from 'better-sqlite3';

export async function getAll() {
	const db = new Database(DB_PATH, {
		readonly: true,
		verbose: console.log
	});
	const stmt = db.prepare('SELECT * FROM driver');
	let res = stmt.all();
	return res;
}
