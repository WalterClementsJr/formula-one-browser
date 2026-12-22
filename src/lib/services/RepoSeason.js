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
      -- gather drivers that participated in races from that year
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
      -- join to get driver data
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
      WITH
        cconstructors AS (
          SELECT
            e.id AS 'entrant_id',
            GROUP_CONCAT(DISTINCT secon.engine_manufacturer_id) AS "manufacturer_ids",
            con.id AS 'constructor_id',
            con.name AS 'constructor_name'
          FROM
            season_entrant se
            JOIN season_entrant_constructor secon ON secon.entrant_id = se.entrant_id AND secon.year = @year
            JOIN constructor con ON secon.constructor_id = con.id
            JOIN entrant e ON se.entrant_id = e.id
          WHERE
            se.year = @year
          GROUP BY
            e.id
        ),
        cchassis AS (
          SELECT
            e.id AS 'entrant_id',
            Group_concat(DISTINCT sec.chassis_id) AS chassis_ids
          FROM
            season_entrant se
            JOIN entrant e ON se.entrant_id = e.id
            JOIN season_entrant_chassis sec ON se.entrant_id = sec.entrant_id
            AND se.year = sec.year
          WHERE
            se.year = @year
          GROUP BY
            e.id
        )
      SELECT
        e.id AS 'entrant_id',
        e.name AS 'entrant_name',
        con.manufacturer_ids,
        con.constructor_id,
        con.constructor_name,
        chas.chassis_ids,
        se.year,
        se.country_id,
        c.alpha2_code,
        c.name AS "country_name",
        scs.position_number,
        scs.points
      FROM
        season_entrant se
        JOIN cchassis chas ON se.entrant_id = chas.entrant_id
        JOIN cconstructors con ON con.entrant_id = se.entrant_id
        JOIN entrant e ON se.entrant_id = e.id
        JOIN country c ON c.id = se.country_id
        JOIN season_constructor_standing scs ON scs.constructor_id = con.constructor_id AND scs.year = @year
      WHERE
        se.year = @year
      ORDER BY con.constructor_id
    `);
    return stmt.all({ year });
  }

  // get all race result of driver
  async getDriverResultInYear(driverId, year) {
    const st = this.db.prepare(`
      select
      r.id,
      rd.position_number,
      rd.position_text,
      rd.race_pole_position,
      rd.constructor_id,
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
