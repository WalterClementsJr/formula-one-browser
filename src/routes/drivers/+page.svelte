<script>
	let { data } = $props();
	let drivers = $derived(data.drivers);
</script>

<h1>Driver list</h1>

<ul>
	{#each drivers as driver}
		<li>
    <a target=_blank href="./{driver.id}">
      <b>{driver.name}</b></a> - {driver.abbreviation}
    </li>
	{/each}
</ul>
