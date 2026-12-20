import { repoSeason } from '#lib/services/RepoSeason.js';
import { ENV } from '$app/env/private';

let seasons = await repoSeason.getAllSeasons();
// shorten build time
seasons = ENV == 'dev' ? seasons.slice(-5) : seasons;

export async function load() {
  return { seasons };
}
