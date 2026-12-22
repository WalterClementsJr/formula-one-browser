import { repoDriver } from '#lib/services/RepoDriver.js';
import { repoMisc } from '#lib/services/RepoMisc.js';
import { RACE_TYPE, repoRace } from '#lib/services/RepoRace.js';
import { repoSeason } from '#lib/services/RepoSeason.js';
import { Utils } from '#lib/services/Utils.js';

export const prerender = true;

const getEntrantsFromSeason = async function (year) {
  return await repoSeason.getEntrantDataInSeason(year).then(async (teams) => {
    await Promise.all(
      teams.map(async (team) => {
        team.drivers = await repoSeason.getDriverOfEntrantYear(team.entrant_id, year);

        team.chassis = await Promise.all(
          (team.chassis_ids ?? '').split(',').map(async (id) => {
            return await repoMisc.getChassis(id);
          }),
        );
        team.manufacturers = await Promise.all(
          (team.manufacturer_ids ?? '').split(',').map(async (id) => {
            return await repoMisc.getManufacturer(id);
          }),
        );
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
  const year = params.year;
  const entries = await getEntrantsFromSeason(year);
  const entriesMap = {};
  entries.map((e) => {
    entriesMap[e.id] = e;
  });
  const races = await getCalendar(year);
  const drivers = await repoDriver.getDriversStanding(year);

  const constructorResults = {};
  // load driver and constructor race result
  await drivers.map(async (driver) => {
    driver.results = {};
    await repoSeason.getDriverResultInYear(driver.id, year).then((results) => {
      results.map((result) => {
        driver.results[result.id] = result;
        driver.results[result.id] = result;

        const conId = result.constructor_id;
        console.log(conId);

        if (constructorResults[result.id] == undefined) {
          constructorResults[result.id] = {};
        }
        if (constructorResults[result.id][conId] == undefined) {
          constructorResults[result.id][conId] = [];
        }
        constructorResults[result.id][conId].push(result);
      });
    });
  });
  console.log(constructorResults);

  return {
    title: `${params.year} Formula One season`,
    entries,
    races,
    drivers,
    constructorResults,
  };
}
