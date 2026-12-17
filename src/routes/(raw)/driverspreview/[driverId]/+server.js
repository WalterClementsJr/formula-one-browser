import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { repoDriver } from '#lib/services/RepoDriver.js';
import { render } from 'svelte/server';
import DriverPreviewData from '#lib/components/DriverPreviewData.svelte';

export const prerender = true;

export async function GET({ params }) {
  const driver = await repoDriver.getById(params.driverId);
  const imageFile = resolve(process.cwd(), 'static', 'imgs', `${driver.id}.jpg`);
  const imageSrc = existsSync(imageFile) ? `/imgs/${driver.id}.jpg` : '/imgs/generic.jpg';
  const { body } = render(DriverPreviewData, { props: { driver, imageSrc } });

  return new Response(body, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
