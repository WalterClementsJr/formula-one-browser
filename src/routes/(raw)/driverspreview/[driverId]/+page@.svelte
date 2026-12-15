<script>
	import ShortDriverDisplay from '#lib/components/ShortDriverDisplay.svelte';

	const { data } = $props();
	const driver = $derived(data.driver);
</script>

<div>

<ShortDriverDisplay driver={driver} />

</div>

