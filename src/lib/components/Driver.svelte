<script>
  import Country from '#lib/components/Country.svelte';

  let { driver } = $props();
</script>

<div class="driver-name">
  <Country country={driver.country_name} alpha2={driver.alpha2_code} />
  <a href="/driverspreview/{driver.id}">{driver.name}</a>
</div>

<style>
  :global {
    .driver-name {
      white-space: nowrap;
    }
  }
</style>
