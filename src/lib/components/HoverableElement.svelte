<script>
  import CustomTooltip from './CustomTooltip.svelte';
  import { resolve } from '$app/paths';

  // @content: displayed text
  // @previewUrl: url to find the tooltip content
  let { children, id, fetchFromUrl } = $props();

  let hover = $state(false);
  let html = $state('');
  let trigger = $state();
  let contentReady = $state(false);

  let timer;

  const handleMouseEnter = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      hover = true;
      loadContent();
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

  let loading = false;

  const loadContent = async () => {
    if (loading || contentReady) return;
    loading = true;
    const text = await getPreviewData(fetchFromUrl);
    html = text;
    await waitForImages(text);
    contentReady = true;
    loading = false;
  };

  const waitForImages = async function (htmlText) {
    const doc = new DOMParser().parseFromString(htmlText, 'text/html');
    const imgs = doc.querySelectorAll('img');
    if (imgs.length === 0) return;
    await Promise.all(
      Array.from(imgs).map((img) => {
        const src = img.getAttribute('src');
        if (!src) return Promise.resolve();
        return new Promise((resolve) => {
          const preload = new Image();
          preload.addEventListener('load', resolve, { once: true });
          preload.addEventListener('error', resolve, { once: true });
          preload.src = src;
          if (preload.complete) resolve();
        });
      }),
    );
  };

  const getPreviewData = async function (url) {
    return await fetch(resolve(`/${url}`))
      .then((res) => {
        if (!res.ok) {
          return `<h1>No Data</h1>`;
        }
        return res.text();
      })
      .catch((err) => {
        console.error(err);
        return `<h1>No Data</h1>`;
      });
  };
</script>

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
    open={hover && contentReady}
    onEnter={handleTooltipEnter}
    onLeave={handleMouseLeave}
  >
    <!-- eslint-disable-next-line svelte/no-at-html-tags -->
    {@html html ?? ''}
  </CustomTooltip>
</div>

<style>
</style>
