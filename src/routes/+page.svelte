<script>
	let { data } = $props();
	const { drivers } = data;

  console.log("saw drivers", drivers.length);
</script>

<h1>Driver list</h1>

<ul>
	{#each drivers as driver}
		<li><b>{driver.name}</b> - {driver.abbreviation}</li>
	{/each}
</ul>
