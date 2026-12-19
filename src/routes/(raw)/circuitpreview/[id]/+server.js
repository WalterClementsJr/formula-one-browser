import { repoMisc } from '#lib/services/RepoMisc.js';
import { render } from 'svelte/server';
import PreviewCircuit from '#lib/components/Previewcircuit.svelte';

export const prerender = true;

export async function GET({ params }) {
  const circuit = await repoMisc.getById(params.id);
  const imageSrc = `/imgs/circuits/${circuit.id}.jpg`;
  const { body } = render(PreviewCircuit, { props: { circuit, imageSrc } });

  return new Response(body, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
