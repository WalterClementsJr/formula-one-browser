import { DB } from '#lib';

class RepoDriver {
  constructor(db) {
    this.db = db;
  }

  async getDriversStanding(year) {
    const st = this.db.prepare(`
      select
      d.*,
      co.alpha2_code,
      co.name as "country_name",
      sds.position_number,
      sds.points
      from season_driver_standing sds
      join driver d on d.id=sds.driver_id
      JOIN country co on co.id = d.nationality_country_id
      where sds.year=?
    `);
    return st.all(year);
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
