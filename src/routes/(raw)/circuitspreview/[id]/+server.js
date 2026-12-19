import { repoMisc } from '#lib/services/RepoMisc.js';
import { render } from 'svelte/server';
import PreviewCircuit from '#lib/components/PreviewCircuit.svelte';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

export const prerender = true;
const extension = 'webp';

export async function GET({ params }) {
  const circuit = await repoMisc.getCircuit(params.id);

  const imageFile = resolve(
    process.cwd(),
    'static',
    'imgs',
    'circuits',
    `${circuit.id}.${extension}`,
  );
  const imageSrc = existsSync(imageFile)
    ? `/imgs/circuits/${circuit.id}.${extension}`
    : '/imgs/placeholder.jpeg';

  const { body } = render(PreviewCircuit, { props: { circuit, imageSrc } });

  return new Response(body, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
