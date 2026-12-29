<!-- TODO: load from markdown scripting -->
<script>
  import Country from './Country.svelte';
  import PreviewCard from './PreviewCard.svelte';

  const { circuit, imageSrc } = $props();
</script>

<PreviewCard {imageSrc} imageAlt={circuit.name}>
  <p>
    <b>{circuit.name}</b>, from <Country
      alpha2={circuit.alpha2_code}
      country={circuit.country_name}
    />
  </p>
</PreviewCard>
