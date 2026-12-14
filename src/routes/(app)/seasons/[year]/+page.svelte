<script>
  import { page } from '$app/state';
  import Country from '#lib/components/Country.svelte';

  const year = $derived(page.params.year);
  const {data} = $props();

  const {races, entries} = $derived(data);
  console.log(races[0])
</script>


<h2>Entries</h2>

<table>
  <caption>Teams and drivers that are contracted in the {year} World Championship</caption>

  <thead>
    <tr>
      <th scope="col">Entrant</th>
      <th scope="col">Constructor</th>
      <th scope="col">Chassis</th>
      <th scope="col">Drivers</th>
    </tr>
  </thead>

  <tbody>

    {#each entries as entry}

    <tr>
      <td>
        <div>
          <Country country= {entry.country_name} alpha2={entry.alpha2_code} /> {entry.entrant_name}
        </div>
      </td>
      <td>{entry.constructor_full_name}</td>
      <td>{entry.chassis_full_name}</td>
      <td>
        {#each entry.drivers as driver}
          <Country country={driver.country_name} alpha2={driver.alpha2_code} />{driver.name} <br/>
        {/each}
      </td>
    </tr>

    {/each}

  </tbody>

</table>

<h2>Calendar</h2>

<table>
<thead>
<tr>
  <th>Round</th>
  <th>Grand Prix</th>
  <th>Circuit</th>
  <th>Date</th>
</tr>
</thead>

<tbody>

  {#each races as race }
    <tr></tr>
    <tr>
      <td>{race.round}</td>
      <td><a href="/races/{race.id}">{race.official_name}</a></td>
      <td><span><Country country={race.circuit.country_name} alpha2={race.circuit.alpha2_code}/> {race.circuit.full_name}, {race.circuit.place_name}</span></td>
      <td>{race.date}</td>
    </tr>
  {/each}

</tbody>
</table>

