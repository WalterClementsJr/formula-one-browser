<script>
  import { resolve } from '$app/paths';
  import Country from '#lib/components/Country.svelte';
  import CustomTooltip from './CustomTooltip.svelte';

  let { driver } = $props();

  let hover = $state(false);
  let html = $state();
  let trigger = $state();

  let timer;

  const handleMouseEnter = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      hover = true;
      timer = null;
    }, 400);
  };

  const handleMouseLeave = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      hover = false;
      timer = null;
    }, 400);
  };

  const handleTooltipEnter = () => {
    clearTimeout(timer);
    timer = null;
    hover = true;
  };

  $effect(async () => {
    if (hover && html === undefined) {
      html = await getDriverShortPage(driver.id);
    }
  });

  const getDriverShortPage = async function (id) {
    return await fetch(`/driverspreview/${id}`)
      .then((res) => {
        if (!res.ok) {
          return `<h1>No Data</h1>`;
        }
        return res.text();
      })
      .catch((err) => {
        console.err(err);
        return `<h1>No Data</h1>`;
      });
  };
</script>

<div>
  <Country country={driver.country_name} alpha2={driver.alpha2_code} />

  <div class="tooltip-wrapper">
    <a
      bind:this={trigger}
      href={resolve('/driverspreview/[driverId]', { driverId: driver.id })}
      class="tooltip-trigger"
      aria-describedby="tooltip-{driver.id}"
      onmouseenter={handleMouseEnter}
      onmouseleave={handleMouseLeave}
      onfocusin={handleMouseEnter}
      onfocusout={handleMouseLeave}
    >
      {driver.name}
    </a>
    <CustomTooltip
      anchor={trigger}
      id="tooltip-{driver.id}"
      open={hover}
      onEnter={handleTooltipEnter}
      onLeave={handleMouseLeave}
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- This HTML is rendered by our own Svelte endpoint. -->
      {@html html ?? ''}
    </CustomTooltip>
  </div>
</div>

<style>
  :global {
    .tooltip-wrapper {
      display: inline-block;
    }

    .tooltip-card {
      width: 100%;
      max-width: 100%;
      max-height: 400px;
      box-sizing: border-box;
      display: flex;
      gap: 12px;
      padding: 12px;
    }

    .tooltip-image {
      width: min(300px, 100%);
      max-width: 100%;
      max-height: 300px;
      height: auto;
      aspect-ratio: 1;
      flex-shrink: 0;
      object-fit: cover;
    }

    .tooltip-text {
      flex: 1;
      min-width: 0; /* allows text truncation */
    }
  }
</style>
