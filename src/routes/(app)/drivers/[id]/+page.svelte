<script>
  import Country from '#lib/components/Country.svelte';
  import { Utils } from '#lib/services/Utils.js';
  import { resolve } from '$app/paths';

  let { data } = $props();

  const { meta, content, imageSrc } = $derived(data);
  const lastTeam = $derived(meta.constructorHistory[meta.constructorHistory.length - 1]);
</script>

<svelte:head>
  <title>{data.title}</title>
</svelte:head>

<section class="driver-header">
  <div class="driver-summary">
    {#if imageSrc}
      <img class="driver-image" src={imageSrc} alt={meta.driver.name} />
    {/if}

    <div class="driver-details">
      <h1>{meta.driver.name}</h1>

      <dl class="driver-facts">
        <div>
          <dt>Nationality</dt>
          <dd>
            <Country country={meta.driver.country_name} alpha2={meta.driver.alpha2_code} />
            {meta.driver.country_name}
          </dd>
        </div>
        <div>
          <dt>Born</dt>
          <dd>
            {Utils.dateFormat(meta.driver.date_of_birth)}{meta.driver.date_of_death
              ? ' - ' + Utils.dateFormat(meta.driver.date_of_death)
              : ' '}
            (age {meta.driver.age})
          </dd>
        </div>
        {#if meta.firstGrandPrix}
          <div>
            <dt>First Grand Prix</dt>
            <dd>{meta.firstGrandPrix.short_name} {meta.firstGrandPrix.year}</dd>
          </div>
        {/if}
        {#if meta.latestGrandPrix}
          <div>
            <dt>Last Grand Prix</dt>
            <dd>{meta.latestGrandPrix.short_name} {meta.latestGrandPrix.year}</dd>
          </div>
        {/if}
        <div>
          <dt>Last team</dt>
          <dd>
            <a href={resolve('/constructors/[id]', { id: lastTeam.id })}>{lastTeam?.full_name}</a>
          </dd>
        </div>
      </dl>
    </div>
  </div>

  <hr />
  <dl class="driver-achievements">
    <div>
      <dt>World driver champion</dt>
      <dd>{meta.driver.total_championship_wins}</dd>
    </div>
    <div>
      <dt>GP participated</dt>
      <dd>{meta.driver.total_race_entries}</dd>
    </div>
    <div>
      <dt>Race wins</dt>
      <dd>{meta.driver.total_race_wins}</dd>
    </div>
    <div>
      <dt>Poles</dt>
      <dd>{meta.driver.total_pole_positions}</dd>
    </div>
    <div>
      <dt>Podiums</dt>
      <dd>{meta.driver.total_podiums}</dd>
    </div>
    <div>
      <dt>Constructors</dt>
      <dd>
        {#each meta.constructorHistory as con, i}
          {#if i > 0},
          {/if} <a href={resolve('/constructors/[id]', { id: con.id })}>{con.name}</a>
          <span>({con.tenure})</span>
        {/each}
      </dd>
    </div>
  </dl>
  <hr />
</section>

{#if content}
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <article class="driver-prose">{@html content}</article>
{/if}
