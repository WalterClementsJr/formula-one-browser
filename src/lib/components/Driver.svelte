<script>
  import { resolve } from '$app/paths';
  import Country from '#lib/components/Country.svelte';

  let { driver } = $props();
</script>

<span>
  <span class="line">
    <Country country={driver.country_name} alpha2={driver.alpha2_code} />
    <a href={resolve('/drivers/[id]', { id: driver.id })}>{driver.name}</a>
    <a class="ghost-link" href={resolve('/driverspreview/[id]', { id: driver.id })}></a>
  </span>
</span>

<style>
</style>
