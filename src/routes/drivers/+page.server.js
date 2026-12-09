// src/routes/drivers/+page.server.js
import { getAll } from '#lib/services/RepoDriver.js';

export async function load() {
	return { drivers: await getAll() };
}
