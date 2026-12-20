<script>
  import Country from '#lib/components/Country.svelte';

  let { driver } = $props();
</script>

<span>
  <span class="line">
    <Country country={driver.country_name} alpha2={driver.alpha2_code} />
    <a>{driver.name}</a>
    <!-- for static scraper -->
    <a class="ghost-link" href="/driverspreview/{driver.id}"></a>
  </span>
</span>

<style>
</style>
