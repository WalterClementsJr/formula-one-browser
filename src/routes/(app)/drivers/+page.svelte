<script>
  let { data } = $props();
  let drivers = $derived(data.drivers);
</script>

<h1>Driver list</h1>

<ul>
  {#each drivers as driver}
    <li>
      <a href="/driverspreview/{driver.id}"> <b>{driver.name}</b></a> - {driver.abbreviation}
    </li>
  {/each}
</ul>
