<script>
import Country from "#lib/components/Country.svelte"
	import CustomTooltip from "./CustomTooltip.svelte";

let {driver} = $props();

let hover = $state(false);
let html = $state();

$inspect(hover, html);

let timer;

const handleMouseEnter = () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    hover = true;
  }, 300);
}

const handleMouseLeave = () => {
  clearTimeout(timer);
  timer = null;
  hover = false;
}

$effect(async () => {
  if (hover && html === undefined) {
    html = await getDriverShortPage(driver.id);
  }
});

const getDriverShortPage = async function(id) {
  return await fetch(`/driverspreview/${id}`).then((res) => {
    if (!res.ok) {
      return `<h1>No Data</h1>`;
    }
    console.log("fetched", driver.id);
    return res.text();
  }).catch((err) => {
    console.err(err);
    return `<h1>No Data</h1>`
  })
}

</script>

<style>

.tooltip-wrapper {
  position: relative;
  display: inline-block;
}

.tooltip-box {
  position: absolute;
  top: 50%;
  left: calc(100% + 8px);
  transform: translateY(-50%);
  z-index: 10;
  width: max-content;
  max-width: 240px;
  padding: 6px 10px;
  border-radius: 4px;
  background-color: #fefefe;
  color: black;
  font-size: 0.8rem;
  line-height: 1.4;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.15s ease, visibility 0.15s ease;
}

.tooltip-wrapper:hover .tooltip-box,
.tooltip-wrapper:focus-within .tooltip-box {
  opacity: 1;
  visibility: visible;
}

:global{

.tooltip-card {
  width: 400px;           /* fixed */
  max-height: 400px;      /* content scrolls */
  display: flex;
  gap: 12px;
  padding: 12px;
}
.tooltip-image {
  width: 300px;
  height: 300px;
  flex-shrink: 0;
  object-fit: cover;
}

.tooltip-text {
  flex: 1;
  min-width: 0;           /* allows text truncation */
}

}

</style>

<div
  onmouseenter={() => ( handleMouseEnter() )}
  onmouseleave={() => ( handleMouseLeave() )}
>

<div class="tooltip-wrapper">

<Country country={driver.country_name} alpha2={driver.alpha2_code} />

<a id="trigger-{driver.id}" href="" class="tooltip-trigger" aria-describedby="tooltip-{driver.id}">{driver.name}</a>

<div id="tooltip-{driver.id}" role='tooltip' class="tooltip-box">
  <CustomTooltip html={html} />
</div>

{#if hover == true}
ok
{/if}

</div>

</div>

