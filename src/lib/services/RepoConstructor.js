import { DB } from '#lib';

class RepoConstructor {
  constructor(db) {
    this.db = db;
  }

  async getById(id) {
    const stmt = this.db.prepare(`
      SELECT
        c.*,
        co.alpha2_code,
        co.name as "country_name"
      FROM constructor c
      JOIN country co on co.id = c.country_id
      WHERE c.id=?
    `);
    return stmt.get(id);
  }

  async getAllIds() {
    const stmt = this.db.prepare(`
      SELECT id
      FROM constructor
      ORDER BY id
    `);
    return stmt.all().map((row) => row.id);
  }

  async getFirstAndLatestGrandPrix(constructorId) {
    const stmt = this.db.prepare(`
      select
        r.official_name,
        r.year,
        gp.short_name
      from race_data rd
      join race r on r.id = rd.race_id
      join (
        select rd.constructor_id, min(race_id) as mn, max(race_id) as mx
        from race_data rd
        where constructor_id=@constructorId
          and type='QUALIFYING_RESULT'
      ) m on rd.race_id in (m.mn, m.mx) and m.constructor_id=rd.constructor_id
      join grand_prix gp on gp.id=r.grand_prix_id
      where rd.type = 'QUALIFYING_RESULT'
      order by rd.race_id
    `);
    return stmt.all({ constructorId });
  }

  async getChampionshipYears(constructorId) {
    const stmt = this.db.prepare(`
      select year
      from season_constructor_standing
      where constructor_id = @constructorId and championship_won = 1
      order by year
    `);
    return stmt.all({ constructorId }).map((row) => row.year);
  }
}

const repoConstructor = new RepoConstructor(DB);
export { repoConstructor };
