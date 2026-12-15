<script>
import Country from "#lib/components/Country.svelte"

let {driver} = $props();

let hover = $state(false);
let html = $state();

$inspect(hover);

$effect(async () => {
   html = await getDriverShortPage(driver.id);
});

const getDriverShortPage = async function(id) {
  return await fetch(`/driverspreview/${id}`).then((res) => {
    if (!res.ok) {
      return `<h1>No Data</h1>`;
    }
    return res.text();
  }).catch((err) => {
    console.err(err);
    return `<h1>No Data</h1>`
  })
}

</script>


<div
  onmouseenter={() => { hover = true; }}
  onmouseleave={() => (hover = false )}
>

<Country country={driver.country_name} alpha2={driver.alpha2_code} />
<a href="">{driver.name} </a>

</div>

{#if hover == true}
  {html}
{/if}
