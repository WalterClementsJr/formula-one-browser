import { error } from '@sveltejs/kit';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoConstructor } from '#lib/services/RepoConstructor.js';
import { getConstructorContent } from '#lib/services/ConstructorContent.js';
import { asset } from '$app/paths';

export const prerender = true;

export async function load({ params }) {
  const constructor = await repoConstructor.getById(params.id);

  if (!constructor) {
    error(404, 'Constructor not found');
  }

  const grandPrix = await repoConstructor.getFirstAndLatestGrandPrix(params.id);
  const content = getConstructorContent(params.id);

  const imageFile = resolve(process.cwd(), 'static', 'imgs', 'constructors', `${params.id}.jpg`);
  const imageSrc = existsSync(imageFile) ? `/imgs/constructors/${params.id}.jpg` : null;

  const championshipYears = await repoConstructor.getChampionshipYears(params.id);

  return {
    title: constructor.name,
    constructor,
    firstGrandPrix: grandPrix[0] ?? null,
    latestGrandPrix: grandPrix[grandPrix.length - 1] ?? null,
    content,
    imageSrc: asset(imageSrc ?? ''),
    championshipYears,
  };
}
