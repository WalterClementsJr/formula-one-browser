<script>
	import DriverPopup from '#lib/components/DriverPopup.svelte';

	let { data } = $props();
	const driver = $derived(data.driver);
</script>

<div>

<DriverPopup driver={driver} />

</div>

