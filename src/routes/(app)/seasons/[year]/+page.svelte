<script>
  import { page } from '$app/state';
  import Country from '#lib/components/Country.svelte';
  import ResultCell from '#lib/components/ResultCell.svelte';
  import Driver from '#lib/components/Driver.svelte';
  import HoverableElement from '#lib/components/HoverableElement.svelte';
  import Circuit from '#lib/components/Circuit.svelte';

  const year = $derived(page.params.year);

  const { data } = $props();
  const { races, entries, drivers } = $derived(data);
  console.log(drivers);

</script>

<svelte:head>
  <title>{page.data.title}</title>
</svelte:head>

<h2>Entries</h2>

<div class="table-scroll">
  <table class="data-table numbered">
    <caption>Contracted teams and drivers in the {year} World Championship</caption>

    <thead>
      <tr>
        <th rowspan="2" scope="col"></th>
        <th rowspan="2" scope="col">Entrant</th>
        <th rowspan="2" scope="col">Constructor</th>
        <th rowspan="2" scope="col">Chassis</th>
        <th scope="col" colspan="3">Drivers</th>
      </tr>
      <tr>
        <th>No.</th>
        <th>Name</th>
        <th>Rounds</th>
      </tr>
    </thead>

    <tbody>
      {#each entries as entry, index}
        <tr>
          <td>{index + 1}</td>
          <td>
            <div>
              <Country country={entry.country_name} alpha2={entry.alpha2_code} />
              {entry.entrant_name}
            </div>
          </td>
          <td>{entry.constructor_full_name}</td>
          <td>{entry.chassis_full_name}</td>
          <td>
            {#each entry.drivers as driver}
              <span>{driver.driver_number}</span><br />
            {/each}
          </td>
          <td>
            {#each entry.drivers as driver}
              <HoverableElement
                fetchFromUrl={`driverspreview/${driver.id}`}
                id="driver-{driver.id}"
              >
                <Driver {driver} />
              </HoverableElement>
              <br />
            {/each}
          </td>
          <td>
            {#each entry.drivers as driver}
              <span>{driver.rounds_text}</span><br />
            {/each}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<h2>Calendar</h2>

<div>
  <table class="data-table numbered">
    <thead>
      <tr>
        <th>Rnd</th>
        <th>Grand Prix</th>
        <th>Circuit</th>
        <th>Date</th>
      </tr>
    </thead>

    <tbody>
      {#each races as race}
        <tr>
          <td>{race.round}</td>
          <td><a href="/races/{race.id}">{race.official_name}</a></td>
          <td>
            <HoverableElement
              fetchFromUrl={`circuitspreview/${race.circuit.id}`}
              id="circuit-{race.circuit.id}"
            >
              <Circuit circuit={race.circuit} />
            </HoverableElement>
          </td>
          <td>{race.date}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<h2>Results and standings</h2>

<h3>Grand Prix</h3>

<h3>World Drivers' Championship standings</h3>

{#snippet tableHead(races)}
  <thead>
    <tr>
      <th>Pos.</th>
      <th>Driver</th>
      {#each races as race}
        <th>
          <HoverableElement
            fetchFromUrl={`circuitspreview/${race.circuit.id}`}
            id="calendar-{race.circuit.id}"
          >
            <Country country={race.circuit.country_name} alpha2={race.circuit.alpha2_code} />
            <br />
            <a title={race.circuit.place_name}>{race.circuit.ioc_code}</a>
          </HoverableElement>
        </th>
      {/each}
      <th>Pnts.</th>
    </tr>
  </thead>
{/snippet}

<div>
  <table class="data-table numbered">
    {@render tableHead(races)}

    <tbody>
      {#each drivers as driver}
        <tr>
          <td>{driver.position_number}</td>
          <td>
            <HoverableElement fetchFromUrl={`driverspreview/${driver.id}`} id="driver-{driver.id}">
              <Driver {driver} />
            </HoverableElement>
          </td>
          {#each races as race}
            {#if driver.results[race.id]}
              <!-- this is a <td> -->
              <ResultCell
                isPole={driver.results[race.id].race_pole_position}
                position={driver.results[race.id].position_number ? driver.results[race.id].position_number : driver.results[race.id].position_text }
                isFastest={driver.results[race.id].position_fastest_lap === 1}
              />
                <!-- {driver.results[race.id]?.position_text} -->
            {:else}
              <td></td>
              <!-- else content here -->
            {/if}
          {/each}
          <td>{driver.points}</td>
        </tr>
      {/each}
    </tbody>

    {@render tableHead(races)}
  </table>
</div>

<h3>World Constructors' Championship standings</h3>

<style>
</style>
