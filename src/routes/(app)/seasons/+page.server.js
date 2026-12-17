import { repoSeason } from '#lib/services/RepoSeason.js';

let seasons = [];

seasons = await repoSeason.getAllSeasons();

export async function load() {
  return { seasons };
}
