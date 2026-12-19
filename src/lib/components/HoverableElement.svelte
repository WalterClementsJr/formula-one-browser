<script>
  import CustomTooltip from './CustomTooltip.svelte';

  // @content: displayed text
  // @previewUrl: url to find the tooltip content
  let { children, id, fetchFromUrl } = $props();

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
      html = await getPreviewData(fetchFromUrl);
    }
  });

  const getPreviewData = async function (url) {
    return await fetch(`/${url}`)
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

<div class="line">
  <div class="tooltip-wrapper">
    <div
      bind:this={trigger}
      class="tooltip-trigger"
      aria-describedby="tooltip-{id}"
      role="tooltip"
      onmouseenter={handleMouseEnter}
      onmouseleave={handleMouseLeave}
      onfocusin={handleMouseEnter}
      onfocusout={handleMouseLeave}
    >
      {@render children()}
    </div>
    <CustomTooltip
      anchor={trigger}
      id="tooltip-{id}"
      open={hover}
      onEnter={handleTooltipEnter}
      onLeave={handleMouseLeave}
    >
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html html ?? ''}
    </CustomTooltip>
  </div>
</div>

<style>
  .line {
    white-space: nowrap;
  }
</style>
