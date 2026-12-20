<script>
  import Country from '#lib/components/Country.svelte';

  let { circuit } = $props();
</script>

<span>
  <span class="line">
    <Country country={circuit.country_name} alpha2={circuit.alpha2_code} />
    <a> {circuit.full_name}</a>
  </span>, {circuit.place_name}
  <a class="ghost-link" href="/circuitspreview/{circuit.id}"></a>
</span>

<style>
</style>
