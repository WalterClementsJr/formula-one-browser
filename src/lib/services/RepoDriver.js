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
    const stmt = this.db.prepare(`
      SELECT
      d.*,
      co.alpha2_code,
      co.name as "country_name"
      FROM driver d
      JOIN country co on co.id = d.nationality_country_id
      WHERE d.id=?
    `);
    return stmt.get(id);
  }
}

const repoDriver = new RepoDriver(DB);
export { repoDriver };
