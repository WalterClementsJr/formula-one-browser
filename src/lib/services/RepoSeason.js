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
      with dnumber as (
        select
        * from (
          select
          driver_id,
          driver_number,
          count(driver_number) as count,
          row_number() over (partition by rd.driver_id order by rd.driver_number) as rn
          from race_data rd
          join race r on r.id=rd.race_id
          where r.year=@year
          group by driver_number
          order by driver_id
        ) as t
        where t.rn=1
      )

      select
      d.*,
      c.alpha2_code,
      c.name as "country_name",
      sed.rounds_text,
      dnumber.driver_number
      from season_entrant se
      join season_entrant_driver sed on se.entrant_id = sed.entrant_id and sed.year=se.year
      join driver d on d.id = sed.driver_id
      join dnumber on dnumber.driver_id = sed.driver_id
      join country c on c.id = d.nationality_country_id
      where se.year = @year
      and se.entrant_id = @entrantId
      and sed.rounds_text is not null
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

  // get all race result of driver
  async getDriverResultInYear(driverId, year) {
    const st = this.db.prepare(`
      select
      r.id,
      rd.position_number,
      rd.position_text,
      rd.race_pole_position,
      rdlap.position_number as "position_fastest_lap"
      from race r
      join race_data rd on r.id=rd.race_id and rd.type='RACE_RESULT'
      left join race_data rdlap on r.id=rdlap.race_id and rdlap.type='FASTEST_LAP' and rd.driver_id=rdlap.driver_id
      where rd.driver_id=?
      and r.year=?
      order by r.id
    `);
    return st.all(driverId, year);
  }
}

const repoSeason = new RepoSeason(DB);

export { repoSeason };
