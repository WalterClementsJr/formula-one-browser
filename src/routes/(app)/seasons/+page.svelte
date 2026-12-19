<script>
  let { data } = $props();
  let seasons = $derived(data.seasons);
</script>

{#each seasons as season}
  <a href="/seasons/{season.year}">{season.year}</a> <br />
{/each}
