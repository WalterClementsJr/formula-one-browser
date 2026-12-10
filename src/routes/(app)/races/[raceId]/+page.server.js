import { RACE_TYPE, repoRace } from '#lib/services/RepoRace.js';

export const prerender = true;

export async function load({ params }) {
	return {
		raceResult: repoRace.getRaceData(params.raceId, RACE_TYPE.RACE_RESULT),
		qualifyingResult: repoRace.getRaceData(params.raceId, RACE_TYPE.RACE_RESULT),
		sprintResult: repoRace.getRaceData(params.raceId, RACE_TYPE.FREE_PRACTICE_3_RESULT)
	};
}
