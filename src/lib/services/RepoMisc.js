import { DB } from '#lib';

class RepoMisc {
  /**
   * @param {BetterSqlite3.Database} db - database
   *
   */
  constructor(db) {
    /**
     * @type {BetterSqlite3.Database}
     */
    this.db = db;
  }

  async getCircuit(circuitId) {
    const stmt = this.db.prepare(`
      select
      c.*,
      co.alpha2_code,
      co.ioc_code,
      co.name as "country_name"
      from circuit c
      join country co on c.country_id = co.id
      where c.id=?
    `);
    return stmt.get(circuitId);
  }
}

const repoMisc = new RepoMisc(DB);

export { repoMisc };
