import { repoMisc } from '#lib/services/RepoMisc.js';
import { RACE_TYPE, repoRace } from '#lib/services/RepoRace.js';
import { repoSeason } from '#lib/services/RepoSeason.js';
import { Utils } from '#lib/services/Utils.js';

export const prerender = true;

const getEntrantsAndDriversFromSeason = async function (year) {
  return await repoSeason.getEntrantDataInSeason(year).then(async (teams) => {
    await Promise.all(
      teams.map(async (team) => {
        team.drivers = await repoSeason.getDriverOfEntrantYear(team.entrant_id, year);
        console.log(team.drivers);
      }),
    );
    return teams;
  });
};

const getCalendar = async function (year) {
  return await repoRace.getGrandPrixCalendarInYear(year).then(async (races) => {
    // update data for presentation
    await Promise.all(
      races.map(async (race) => {
        race.official_name = race.official_name.replace('Formula 1', '').replace(year, '').trim();
        race.date = Utils.dateFormat(race.date);
        race.circuit = await repoMisc.getCircuit(race.circuit_id);
      }),
    );
    return races;
  });
};

export async function load({ params }) {
  return {
    title: `${params.year} Forumla One season`,
    entries: await getEntrantsAndDriversFromSeason(params.year),
    races: await getCalendar(params.year),
  };
}
