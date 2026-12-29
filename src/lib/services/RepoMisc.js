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

  async getChassis(id) {
    const stmt = this.db.prepare(`
      select * from chassis c
      where id=?
    `);
    return stmt.get(id);
  }

  async getManufacturer(id) {
    const stmt = this.db.prepare(`
      select
      m.*,
      co.alpha2_code,
      co.ioc_code,
      co.name as "country_name"
      from engine_manufacturer m
      join country co on m.country_id = co.id
      where m.id=?
    `);
    return stmt.get(id);
  }

  async getCircuit(id) {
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
    return stmt.get(id);
  }
}

const repoMisc = new RepoMisc(DB);

export { repoMisc };
