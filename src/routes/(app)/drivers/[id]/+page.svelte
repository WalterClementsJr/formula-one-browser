<script>
  import Country from '#lib/components/Country.svelte';
  import { Utils } from '#lib/services/Utils.js';

  let { data } = $props();

  const { driver, firstGrandPrix, latestGrandPrix, content, imageSrc } = $derived(data);
</script>

<svelte:head>
  <title>{data.title}</title>
</svelte:head>

<section class="driver-header">
  <div class="driver-summary">
    {#if imageSrc}
      <img class="driver-image" src={imageSrc} alt={driver.name} />
    {/if}

    <div class="driver-details">
      <h1>
        <Country country={driver.country_name} alpha2={driver.alpha2_code} />
        {driver.name}
      </h1>

      <dl class="driver-facts">
        <div>
          <dt>Nationality</dt>
          <dd>{driver.country_name}</dd>
        </div>
        <div>
          <dt>Born</dt>
          <dd>
            {Utils.dateFormat(driver.date_of_birth)}{driver.date_of_death
              ? ' - ' + Utils.dateFormat(driver.date_of_death)
              : ' '}
            (age {driver.age})
          </dd>
        </div>
        {#if firstGrandPrix}
          <div>
            <dt>First Grand Prix</dt>
            <dd>{firstGrandPrix.short_name} {firstGrandPrix.year}</dd>
          </div>
        {/if}
        {#if latestGrandPrix}
          <div>
            <dt>Latest Grand Prix</dt>
            <dd>{latestGrandPrix.short_name} {latestGrandPrix.year}</dd>
          </div>
        {/if}
      </dl>
    </div>
  </div>

  <h2>Achievements</h2>
  <dl class="driver-achievements">
    <div>
      <dt>World driver champion</dt>
      <dd>{driver.total_championship_wins}</dd>
    </div>
    <div>
      <dt>Race wins</dt>
      <dd>{driver.total_race_wins}</dd>
    </div>
    <div>
      <dt>Poles</dt>
      <dd>{driver.total_pole_positions}</dd>
    </div>
    <div>
      <dt>Podiums</dt>
      <dd>{driver.total_podiums}</dd>
    </div>
  </dl>
</section>

{#if content}
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  <article class="driver-prose">{@html content}</article>
{/if}
