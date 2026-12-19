import { DB } from '#lib';

class RepoRace {
  constructor(db) {
    this.db = db;
  }

  // pole and winner of the race
  async getWinnersInRace(raceId) {
    const st = this.db.prepare(`
      select
      d.*
      from race r
      join race_data rd on rd.race_id = r.id
      join driver d on d.id = rd.driver_id
      where r.year =2026
        and (rd.type='RACE_RESULT' or rd.type='QUALIFYING_RESULT')
        and rd.position_display_order=1
        and rd.race_id = 1172
      `);

    return st.all(raceId);
  }

  async getGrandPrixCalendarInYear(year) {
    const st = this.db.prepare(`
      select
      r.*
      from race r
      where r.year =?
      order by r.round
    `);
    return st.all(year);
  }

  async getRaceData(id, type) {
    const st = this.db.prepare(`
      SELECT * FROM race_data
      WHERE race_id=?
      and type=?;
    `);
    return st.all(id, type);
  }
}

export const RACE_TYPE = {
  DRIVER_OF_THE_DAY_RESULT: 'DRIVER_OF_THE_DAY_RESULT',
  FASTEST_LAP: 'FASTEST_LAP',
  FREE_PRACTICE_1_RESULT: 'FREE_PRACTICE_1_RESULT',
  FREE_PRACTICE_2_RESULT: 'FREE_PRACTICE_2_RESULT',
  FREE_PRACTICE_3_RESULT: 'FREE_PRACTICE_3_RESULT',
  PIT_STOP: 'PIT_STOP',
  QUALIFYING_RESULT: 'QUALIFYING_RESULT',
  RACE_RESULT: 'RACE_RESULT',
  STARTING_GRID_POSITION: 'STARTING_GRID_POSITION',
  SPRINT_QUALIFYING_RESULT: 'SPRINT_QUALIFYING_RESULT',
  SPRINT_RACE_RESULT: 'SPRINT_RACE_RESULT',
  SPRINT_STARTING_GRID_POSITION: 'SPRINT_STARTING_GRID_POSITION',
};
export const repoRace = new RepoRace(DB);
