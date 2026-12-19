<script>
  import Country from '#lib/components/Country.svelte';

  let { circuit } = $props();
</script>

<span>
  <span class="circuit-name">
    <Country country={circuit.country_name} alpha2={circuit.alpha2_code} />
  </span>
  {circuit.full_name}, {circuit.place_name}
</span>

<style>
  :global {
    .circuit-name {
      white-space: nowrap;
    }
  }
</style>
