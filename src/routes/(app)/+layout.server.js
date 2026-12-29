import { repoSeason } from '#lib/services/RepoSeason.js';
import { ENV } from '$app/env/public';

let seasons = await repoSeason.getAllSeasons();
// shorten build time
seasons = ENV == 'dev' ? seasons.slice(0, 5) : seasons;

export function load() {
  return { seasons };
}
