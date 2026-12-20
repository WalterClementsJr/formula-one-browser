<script>
  let { data } = $props();
  let seasons = $derived(data.seasons);
</script>

<svelte:head>
  <title>Formula One seasons</title>
</svelte:head>

{#each seasons as season}
  <a href="/seasons/{season.year}">{season.year}</a> <br />
{/each}
