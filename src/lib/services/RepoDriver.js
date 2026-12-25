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

  async getAllIds() {
    const stmt = this.db.prepare(`
      SELECT id FROM driver
      ORDER BY id
    `);
    return stmt.all().map((row) => row.id);
  }

  async getFirstAndLatestGrandPrix(driverId) {
    const stmt = this.db.prepare(`
      select
      r.id as race_id,
      r.year,
      r.round,
      r.official_name,
      r.date,
      rd.position_text,
      rd.position_number
      from race_data rd
      join race r on r.id = rd.race_id
      join (
        select min(race_id) as mn, max(race_id) as mx
        from race_data
        where driver_id = @driverId and type = 'QUALIFYING_RESULT'
      ) m
        on rd.race_id in (m.mn, m.mx)
      where rd.driver_id = @driverId and rd.type = 'QUALIFYING_RESULT'
      order by rd.race_id
    `);
    return stmt.all({ driverId });
  }
}

const repoDriver = new RepoDriver(DB);
export { repoDriver };
