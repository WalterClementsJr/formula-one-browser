// src/routes/drivers/+page.server.js
import { repoDriver } from '#lib/services/RepoDriver.js';

export const prerender = true;

export async function load() {
  return { drivers: await repoDriver.getAll() };
}
