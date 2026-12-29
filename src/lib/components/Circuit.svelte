<script>
  import Country from '#lib/components/Country.svelte';
  import { resolve } from '$app/paths';

  let { circuit } = $props();
</script>

<span>
  <span class="line">
    <Country country={circuit.country_name} alpha2={circuit.alpha2_code} />
    <a> {circuit.full_name}</a>
  </span>, {circuit.place_name}
  <a class="ghost-link" href={resolve('/circuitspreview/[id]', { id: circuit.id })}></a>
</span>

<style>
</style>
