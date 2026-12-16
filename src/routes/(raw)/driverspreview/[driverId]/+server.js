import { repoDriver } from '#lib/services/RepoDriver.js';
import { render } from 'svelte/server';
import DriverPreviewData from '#lib/components/DriverPreviewData.svelte';

export const prerender = true;

export async function GET({ params }) {
	const driver = await repoDriver.getById(params.driverId);
	const { body } = render(DriverPreviewData, { props: { driver } });

	return new Response(body, {
		headers: { 'Content-Type': 'text/html; charset=utf-8' }
	});
}
