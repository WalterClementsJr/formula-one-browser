<!-- Show short description -->
<script>
import Country from "./Country.svelte";

const {driver} = $props();

let desc = $derived.by(() => {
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
    return parts.join(', ');
});
</script>

<div class="tooltip-card">

<div class="">
  <a>
    <img class="tooltip-image"src="/imgs/{driver.id}.jpg" style="">
  </a>
  <div class="tooltip-text">
  <p><b>{driver.name}</b>,
    from <Country alpha2={driver.alpha2_code} country={driver.country_name} />
    {driver.country} currently racing for .<br/>
  {desc}
  </p>
  </div>
</div>

</div>

