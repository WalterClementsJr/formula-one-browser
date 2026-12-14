<!-- Show short description -->
<script>

const {driver} = $props();

let desc = '';

if (driver.total_championship_wins >= 0) {
  desc += `{driver.total_championship_wins} x WDC`;
}
if (driver.total_pole_position >= 0) {
  desc += desc.length > 0 ? ', ' : '';
  desc += `{driver.total_pole_position} x win`;
}
if (driver.total_pole_position >= 0) {
  desc += desc.length > 0 ? ', ' : '';
  desc += `{driver.total_pole_position} x pole`;
}

</script>


<div class="popup" aria-hidden="false" style="left: 648px; top: 2079.8px; bottom: auto; display: block;">

<div class="mwe-popups-container">
  <a class="mwe-popups-discreet">
    <img class="mwe-popups-thumbnail" src="">
  </a>
  <p><b>{driver.name}, from</b> {driver.nationality_country_id} currently racing for Ferrari.<br/>

  {desc}
  </p>
</div>

</div>

