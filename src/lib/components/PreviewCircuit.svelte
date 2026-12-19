<!-- TODO: load from markdown scripting -->
<script>
  import Country from './Country.svelte';

  const { circuit, imageSrc } = $props();
</script>

<div class="tooltip-card">
  <div class="">
    <img class="tooltip-image" src={imageSrc} alt={circuit.name} />
    <div class="tooltip-text">
      <p>
        <b>{circuit.name}</b>, from <Country
          alpha2={circuit.alpha2_code}
          country={circuit.country_name}
        />
      </p>
    </div>
  </div>
</div>
