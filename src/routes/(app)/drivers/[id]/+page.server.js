import { error } from '@sveltejs/kit';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoDriver } from '#lib/services/RepoDriver.js';
import { Utils } from '#lib/services/Utils.js';
import { getDriverContent } from '#lib/services/DriverContent.js';
import { asset } from '$app/paths';

export const prerender = true;

export async function load({ params }) {
  const driver = await repoDriver.getById(params.id);

  if (!driver) {
    error(404, 'Driver not found');
  }

  driver.age = Utils.getAge(driver.date_of_birth, driver.date_of_death);
  const grandPrix = await repoDriver.getFirstAndLatestGrandPrix(params.id);
  const content = getDriverContent(params.id);

  const imageFile = resolve(process.cwd(), 'static', 'imgs', 'drivers', `${driver.id}.jpg`);
  const imageSrc = existsSync(imageFile)
    ? `imgs/drivers/${driver.id}.jpg`
    : 'imgs/drivers/generic.jpg';

  return {
    title: `${driver.name} - ${driver.abbreviation}`,
    meta: {
      driver,
      firstGrandPrix: grandPrix[0] ?? null,
      latestGrandPrix: grandPrix[grandPrix.length - 1] ?? null,
      seasonCount: await repoDriver.getDriverParticipation(params.id),
      constructorHistory: await repoDriver.getDriverConstructorHistory(params.id),
    },
    content,
    imageSrc: asset(imageSrc),
  };
}
