<script>
  import { resolve } from '$app/paths';
  import Country from '#lib/components/Country.svelte';
  import { ENV } from '$app/env/public';

  let { data } = $props();

  const { constructor, firstGrandPrix, latestGrandPrix, content, imageSrc, championshipYears } =
    $derived(data);

  const seasonHref = (year) => resolve('/seasons/[year]', { year: String(year) });
</script>

<svelte:head>
  <title>{data.title}</title>
</svelte:head>

<section class="driver-header">
  <div class="driver-summary">
    {#if imageSrc}
      <img class="driver-image" src={imageSrc} alt={constructor.name} />
    {/if}

    <div class="driver-details">
      <h1>{constructor.name}</h1>

      <dl class="driver-facts">
        <div>
          <dt>Nationality</dt>
          <dd>
            <Country country={constructor.country_name} alpha2={constructor.alpha2_code} />
            {constructor.country_name}
          </dd>
        </div>
        <div>
          <dt>Highest Result</dt>
          <dd>{constructor.best_championship_position}</dd>
        </div>
        {#if firstGrandPrix}
          <div>
            <dt>First Grand Prix</dt>
            <dd>{firstGrandPrix.short_name} {firstGrandPrix.year}</dd>
          </div>
        {/if}
        {#if latestGrandPrix}
          <div>
            <dt>Last GP</dt>
            <dd>{latestGrandPrix.short_name} {latestGrandPrix.year}</dd>
          </div>
        {/if}
        {#if championshipYears.length}
          <div>
            <dt>World Constructor's Cup</dt>
            <dd>
              {#each championshipYears as year, index (year)}
                {#if ENV == 'dev'}
                  {year},
                {:else}
                  {#if index > 0},
                  {/if} <a href={seasonHref(year)}>{year}</a>
                {/if}
              {/each}
            </dd>
          </div>
        {/if}
      </dl>
    </div>
  </div>

  <h2>Achievements</h2>
  <dl class="driver-achievements">
    <div>
      <dt>World constructor cup</dt>
      <dd>{constructor.total_championship_wins}</dd>
    </div>
    <div>
      <dt>Race wins</dt>
      <dd>{constructor.total_race_wins}</dd>
    </div>
    <div>
      <dt>Poles</dt>
      <dd>{constructor.total_pole_positions}</dd>
    </div>
    <div>
      <dt>Podiums</dt>
      <dd>{constructor.total_podiums}</dd>
    </div>
  </dl>
</section>

{#if content}
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <article class="driver-prose">{@html content}</article>
{/if}
