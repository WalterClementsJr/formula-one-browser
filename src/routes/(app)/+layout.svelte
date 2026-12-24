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

<style>
  nav {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 1.25rem;
    margin: 1rem;
    border: 1px solid #d0d5dd;
    border-radius: 0.5rem;
    background: #fff;
  }

  nav > div {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  nav a {
    color: #1d2939;
    text-decoration: none;
    padding-bottom: 2px;
    border-bottom: 2px solid transparent;
    transition:
      color 0.15s ease,
      border-color 0.15s ease;
  }

  nav a:hover {
    color: #e10600;
    border-bottom-color: #e10600;
    outline: none;
    font-weight: inherit;
  }

  nav select {
    color: #1d2939;
    border: 1px solid #d0d5dd;
    border-radius: 0.4rem;
  }

  nav select:hover,
  nav select:focus {
    border-color: #98a2b3;
    outline: none;
    font-weight: inherit;
  }
</style>
