import { repoDriver } from '#lib/services/RepoDriver.js';

export const prerender = true;

export async function load({ params }) {
	return { driver: await repoDriver.getById(params.driverId) };
}
