import { DB } from '#lib';

class RepoDriver {
	constructor(db) {
		this.db = db;
	}

	async getAll() {
		const stmt = this.db.prepare('SELECT * FROM driver');
		return stmt.all();
	}

	async getById(id) {
		const stmt = this.db.prepare('SELECT * FROM driver WHERE id=?');
		return stmt.get(id);
	}
}

const repoDriver = new RepoDriver(DB);
export { repoDriver };
