import { repoSeason } from '#lib/services/RepoSeason.js';
import { ENV } from '$app/env/private';

let seasons = await repoSeason.getAllSeasons();
seasons = seasons.toSorted((a, b) => b.year - a.year);
// shorten build time
seasons = ENV == 'dev' ? seasons.slice(0, 5) : seasons;

export function load() {
  return { seasons };
}
