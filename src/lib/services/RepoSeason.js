import { DB } from '#lib';

class RepoSeason {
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
  async getDriverOfEntrantYear(entrantId, year) {
    const stmt = this.db.prepare(`
      select
      d.*,
      c.alpha2_code,
      c.name as "country_name"
      from season_entrant se
      join season_entrant_driver sed on se.entrant_id = sed.entrant_id and sed.year=se.year
      join driver d on d.id = sed.driver_id
      join country c on c.id = d.nationality_country_id
      where se.year = @year
      and se.entrant_id = @entrantId
      and sed.test_driver=false
    `);
    return stmt.all({ year, entrantId });
  }

  async getNLatestSeasons(limit) {
    const stmt = this.db.prepare(`
      select * from season se limit ?
    `);
    return stmt.all(limit);
  }

  async getAllSeasons() {
    const stmt = this.db.prepare(`
      select * from season se
    `);
    return stmt.all();
  }

  async getEntrantDataInSeason(year) {
    const stmt = this.db.prepare(`
      select
      e.id as 'entrant_id',
      e.name as 'entrant_name',
      se.year,
      se.country_id,
      c.alpha2_code,
      c.name as "country_name",
      con.id as 'constructor_id',
      con.full_name as 'constructor_full_name',
      chassis.full_name as 'chassis_full_name'
      from season_entrant se
      join season_entrant_chassis sec on se.entrant_id = sec.entrant_id and se.year = sec.year
      join season_entrant_constructor secon on secon.entrant_id = se.entrant_id and se.year = secon.year
      join constructor con on secon.constructor_id = con.id
      join entrant e on se.entrant_id = e.id
      join country c on c.id = se.country_id
      join chassis on chassis.id=sec.chassis_id
      where se.year=?
    `);
    return stmt.all(year);
  }
}

const repoSeason = new RepoSeason(DB);

export { repoSeason };
