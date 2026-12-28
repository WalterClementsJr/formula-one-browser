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
        co.name as country_name,
        sd.position_number,
        sd.total_points as points
      from season_driver sd
      join driver d on d.id = sd.driver_id
      join country co on co.id = d.nationality_country_id
      where sd.year = ?
      order by sd.position_number nulls last, sd.total_points desc;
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

  async getFirstAndLatestGrandPrix(driverId) {
    const stmt = this.db.prepare(`
      select
      r.id as race_id,
      r.year,
      r.round,
      r.official_name,
      r.date,
      r.year,
      gp.short_name,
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
      join grand_prix gp on gp.id=r.grand_prix_id
      where rd.driver_id = @driverId and rd.type = 'QUALIFYING_RESULT'
      order by rd.race_id
    `);
    return stmt.all({ driverId });
  }
}

const repoDriver = new RepoDriver(DB);
export { repoDriver };
