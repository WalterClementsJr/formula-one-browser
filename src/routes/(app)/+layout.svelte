<script>
  import '../../app.css';
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';

  let { children, data } = $props();

  const seasons = $derived(data.seasons);
  let selectedYear = $derived(page.params.year ? String(page.params.year) : '');

  const goToSeason = (event) => {
    const year = event.currentTarget.value;
    selectedYear = year;
    if (year) goto(resolve('/seasons/[year]', { year }));
  };
</script>

<svelte:head>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</svelte:head>

<nav>
  <div><a href={resolve('/')}>Home</a></div>
  <div>
    <select bind:value={selectedYear} onchange={goToSeason} aria-label="Season">
      <option value="" disabled>Select season</option>
      {#each seasons as season (season.year)}
        <option value={String(season.year)}>{season.year}</option>
      {/each}
    </select>
    {#each seasons as season (season.year)}
      <a class="ghost-link" href={resolve('/seasons/[year]', { year: String(season.year) })}>
        {season.year}
      </a>
    {/each}
  </div>
</nav>

{@render children()}
