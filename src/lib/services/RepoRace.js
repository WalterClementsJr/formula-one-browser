import { DB } from '#lib';

class RepoRace {
	constructor(db) {
		this.db = db;
	}

	async getAll() {
		const stmt = this.db.prepare('SELECT * FROM driver');
		return stmt.all();
	}

	async getAllRacesInYear(year) {
		const stmt = this.db.prepare(`
      SELECT *
      FROM race
      where year=?
    `);
		return stmt.all(year);
	}

	async getRaceData(id, type) {
		const stmt = this.db.prepare(`
      SELECT * FROM race_data
      WHERE race_id=?
      and type=?;
    `);
		return stmt.all(id, type);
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
	SPRINT_STARTING_GRID_POSITION: 'SPRINT_STARTING_GRID_POSITION'
};
export const repoRace = new RepoRace(DB);
