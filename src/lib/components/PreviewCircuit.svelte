<!-- TODO: load from markdown scripting -->
<script>
  import Country from './Country.svelte';
  import PreviewCard from './PreviewCard.svelte';
  import { asset } from '$app/paths';

  const { circuit, imageSrc } = $props();
</script>

<PreviewCard imageSrc={asset(imageSrc.slice(1))} imageAlt={circuit.name}>
  <p>
    <b>{circuit.name}</b>, from <Country
      alpha2={circuit.alpha2_code}
      country={circuit.country_name}
    />
  </p>
</PreviewCard>
