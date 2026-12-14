// src/routes/drivers/+page.server.js

import { repoRace } from '#lib/services/RepoRace.js';

export const prerender = true;

export async function load() {
	return { latestRaces: await repoRace.getGrandPrixCalendarInYear(2026) };
}
