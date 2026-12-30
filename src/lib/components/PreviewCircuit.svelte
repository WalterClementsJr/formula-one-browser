<script>
  import PreviewCard from './PreviewCard.svelte';
  import { asset } from '$app/paths';

  const { circuit, imageSrc } = $props();
</script>

<PreviewCard imageSrc={asset(imageSrc.slice(1))} imageAlt={circuit.name}>
  <p>
    <b>{circuit.full_name}</b>, from <b>{circuit.country_name}</b>
  </p>
</PreviewCard>
