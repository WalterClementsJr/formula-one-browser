<script>
	let { data } = $props();
	let driver = $derived(data.driver);
</script>

<div>

<h1>{driver.name}</h1>
<div>{driver.nationality_country_id}</div>

</div>

