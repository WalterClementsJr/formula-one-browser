<script>

let {data} = $props();
const latestRaces = $derived(data.latestRaces);

</script>

Latest season

<ul>
{#each latestRaces as race }
  <li><a href="/races/{race.id}">{race.official_name}</a></li>
{/each}
</ul>
