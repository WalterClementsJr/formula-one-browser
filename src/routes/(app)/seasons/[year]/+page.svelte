<script>
  import { page } from '$app/state';
  import Country from '#lib/components/Country.svelte';
  import ResultCell from '#lib/components/ResultCell.svelte';
  import Driver from '#lib/components/Driver.svelte';
  import HoverableElement from '#lib/components/HoverableElement.svelte';
  import Circuit from '#lib/components/Circuit.svelte';
  import { resolve } from '$app/paths';

  const year = $derived(page.params.year);

  const { data } = $props();
  $inspect(data);
  const { constructorResults, races, entries, drivers } = $derived(data);

  const standingEntries = $derived(
    entries.toSorted((a, b) => a.position_number - b.position_number),
  );

  const noEntries = $derived(!entries.length);
  const noRaces = $derived(!races.length);
  const noDrivers = $derived(!drivers.length);
  const noConstructorResults = $derived(!Object.keys(constructorResults).length);
</script>

<svelte:head>
  <title>{data.title}</title>
</svelte:head>

<h2>Entries</h2>

{#if noEntries}
  <p>No entry data available</p>
{:else}
  <div class="table-container">
    <table id="table-entrant" class="data-table">
      <caption>Contracted teams and drivers in the {year} World Championship</caption>

      <thead>
        <tr>
          <th rowspan="2"></th>
          <th rowspan="2">Entrant</th>
          <th rowspan="2">Constructor</th>
          <th rowspan="2">Engine<br />manufacturer</th>
          <th rowspan="2">Chassis</th>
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
            <td class="numbered">{index + 1}</td>
            <td>
              <div>
                <Country country={entry.country_name} alpha2={entry.alpha2_code} />
                {entry.entrant_name}
              </div>
            </td>
            <td>
              <a href={resolve('/constructors/[id]', { id: entry.constructor_id })}>
                {entry.constructor_name}
              </a>
            </td>
            <td>
              <div class="split">
                {#each entry.manufacturers as m}
                  <span>{m.name}</span>
                {/each}
              </div>
            </td>
            <td>
              <div class="split">
                {#each entry.chassis as c}
                  <span>{c.name}</span>
                {/each}
              </div>
            </td>
            <td>
              <div class="split">
                {#each entry.drivers as driver}
                  <span>{driver.driver_number}</span>
                {/each}
              </div>
            </td>
            <td>
              <div class="split">
                {#each entry.drivers as driver}
                  <HoverableElement
                    fetchFromUrl={`driverspreview/${driver.id}`}
                    id="driver-{driver.id}"
                  >
                    <Driver {driver} />
                  </HoverableElement>
                {/each}
              </div>
            </td>
            <td>
              <div class="split">
                {#each entry.drivers as driver}
                  <span>{driver.rounds_text}</span>
                {/each}
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}

<h2>Calendar</h2>

{#if noRaces}
  <p>No race data available</p>
{:else}
  <div class="table-container">
    <table id="table-calendar" class="data-table">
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
            <td class="numbered">{race.round}</td>
            <td>
              <a href={resolve('/circuitspreview/[id]', { id: race.circuit.id })}>
                {race.official_name}
              </a>
            </td>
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
{/if}

<h2>Results and standings</h2>

{#snippet tableHead(type, races)}
  <thead>
    <tr>
      <th>Pos.</th>
      <th>{type === 1 ? 'Driver' : 'Constructor'}</th>
      {#each races as race}
        <th>
          <HoverableElement
            fetchFromUrl={`circuitspreview/${race.circuit.id}`}
            id="calendar-{race.circuit.id}"
          >
            <Country country={race.circuit.country_name} alpha2={race.circuit.alpha2_code} />
            <br />
            <a title={race.circuit.place_name}>{race.circuit.ioc_code}</a>
            <a
              class="ghost-link"
              href={resolve('/circuitspreview/[id]', { id: race.circuit.id })}
              title={race.circuit.place_name}
            ></a>
          </HoverableElement>
        </th>
      {/each}
      <th>Pnts.</th>
    </tr>
  </thead>
{/snippet}

<h3>World Drivers' Championship standings</h3>

{#if noDrivers}
  <p>No driver standings data available</p>
{:else}
  <div class="table-container">
    <table id="table-driver-standing" class="data-table">
      {@render tableHead(1, races)}

      <tbody>
        {#each drivers as driver}
          <tr>
            <td class="numbered">{driver.position_number}</td>
            <td>
              <HoverableElement
                fetchFromUrl={`driverspreview/${driver.id}`}
                id="driver-{driver.id}"
              >
                <Driver {driver} />
              </HoverableElement>
            </td>
            {#each races as race}
              <ResultCell
                isEmpty={driver.results?.[race.id] == undefined}
                isPole={driver.results?.[race.id]?.race_pole_position == 1 ? true : false}
                position={driver.results?.[race.id]?.position_number
                  ? driver.results?.[race.id]?.position_number
                  : driver.results?.[race.id]?.position_text}
                isFastest={driver.result?.s[race.id]?.position_fastest_lap === 1}
              />
            {/each}
            <td class="numbered">{driver.points}</td>
          </tr>
        {/each}
      </tbody>

      {@render tableHead(1, races)}
    </table>
  </div>
{/if}

<h3>World Constructors' Championship standings</h3>

{#if noConstructorResults}
  <p>No constructor results data available</p>
{:else}
  <div class="table-container">
    <table id="table-constructor-standing" class="data-table">
      {@render tableHead(2, races)}

      <tbody>
        {#each standingEntries as entry}
          {@const nOfRacers = Math.max(
            ...Object.values(constructorResults[entry.constructor_id]).map((i) => i.length),
          )}

          {#each { length: nOfRacers }, i}
            {#if i == 0}
              <tr rowspan={nOfRacers}>
                <td class="numbered" rowspan={nOfRacers}>{entry.position_number}</td>
                <td rowspan={nOfRacers}>
                  <span class="line">
                    <Country country={entry.country_name} alpha2={entry.alpha2_code} />
                    <a href={resolve('/constructors/[id]', { id: entry.constructor_id })}>
                      {entry.constructor_name}
                    </a>
                  </span>
                </td>
                {#each races as race}
                  {@const result = constructorResults[entry.constructor_id]?.[race.id]?.[i]}
                  <ResultCell
                    isEmpty={result == undefined}
                    isPole={result?.race_pole_position == 1 ? true : false}
                    position={result?.position_number
                      ? result?.position_number
                      : result?.position_text}
                    isFastest={result?.position_fastest_lap === 1}
                  />
                {/each}
                <td class="numbered" rowspan={nOfRacers}>{entry.points}</td>
              </tr>
            {:else}
              <tr>
                {#each races as race}
                  {@const result = constructorResults[entry.constructor_id]?.[race.id]?.[i]}
                  <ResultCell
                    isEmpty={result == undefined}
                    isPole={result?.race_pole_position == 1 ? true : false}
                    position={result?.position_number
                      ? result?.position_number
                      : result?.position_text}
                    isFastest={result?.position_fastest_lap === 1}
                  />
                {/each}
              </tr>
            {/if}
          {/each}
        {/each}
      </tbody>

      {@render tableHead(2, races)}
    </table>
  </div>
{/if}

<style>
  .split {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
</style>
