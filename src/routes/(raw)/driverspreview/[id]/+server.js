import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoDriver } from '#lib/services/RepoDriver.js';
import { render } from 'svelte/server';
import PreviewDriver from '#lib/components/PreviewDriver.svelte';

export const prerender = true;

export async function GET({ params }) {
  const driver = await repoDriver.getById(params.id);

  const imageFile = resolve(process.cwd(), 'static', 'imgs', 'drivers', `${driver.id}.jpg`);
  const imageSrc = existsSync(imageFile)
    ? `/imgs/drivers/${driver.id}.jpg`
    : '/imgs/drivers/generic.jpg';
  const { body } = render(PreviewDriver, { props: { driver, imageSrc } });

  return new Response(body, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
