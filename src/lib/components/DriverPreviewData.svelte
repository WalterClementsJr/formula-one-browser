<!-- Show short description -->
<script>
  import Country from './Country.svelte';

  const { driver, imageSrc } = $props();

  let desc = $derived.by(() => {
    // show championships, wins, poles, or podiums
    const parts = [];

    if (driver.total_championship_wins > 0) {
      parts.push(`${driver.total_championship_wins} x WDC`);
    }

    if (driver.total_race_wins > 0) {
      parts.push(`${driver.total_race_wins} x race win`);
    }

    if (driver.total_pole_positions > 0) {
      parts.push(`${driver.total_pole_positions} x pole`);
    }
    if (parts.length > 0) return parts.join(', ');

    if (driver.total_podiums > 0) {
      return `${driver.total_podiums} x podium`;
    }
    return '';
  });
</script>

<div class="tooltip-card">
  <div class="">
    <img class="tooltip-image" src={imageSrc} alt={driver.name} />
    <div class="tooltip-text">
      <p>
        <b>{driver.name}</b>, from <Country
          alpha2={driver.alpha2_code}
          country={driver.country_name}
        />
        {driver.country} currently racing for .<br />
        {desc}
      </p>
    </div>
  </div>
</div>
