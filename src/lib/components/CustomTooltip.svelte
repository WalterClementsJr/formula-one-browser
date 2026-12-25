<script>
  let { anchor, id, open, onEnter, onLeave, children } = $props();

  let root;
  let orientation = $state('landscape');
  let tooltipSize = $state(null);

  $effect(() => {
    if (!root) return;

    let img;
    let onLoad;

    const updateOrientation = () => {
      const next = root.querySelector('img');
      if (!next || next === img) return;

      if (img && onLoad) img.removeEventListener('load', onLoad);
      img = next;
      onLoad = () => {
        if (!img.naturalWidth || !img.naturalHeight) return;
        const maxImageSize = 300;
        const scale = Math.min(
          1,
          maxImageSize / img.naturalWidth,
          maxImageSize / img.naturalHeight,
        );
        const width = Math.round(img.naturalWidth * scale);
        const height = Math.round(img.naturalHeight * scale);
        // we want to increase the threshold of a portrait so it would not look funny when stretch vertically
        const isPortrait = height / width > 0.8;

        orientation = isPortrait ? 'portrait' : 'landscape';
        tooltipSize = isPortrait ? { width: width * 2.2, height } : { width, height: height * 1.8 };
      };

      if (img.complete) onLoad();
      else img.addEventListener('load', onLoad);
    };

    updateOrientation();
    const observer = new MutationObserver(updateOrientation);
    observer.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      if (img && onLoad) img.removeEventListener('load', onLoad);
    };
  });

  const positionTooltip = () => {
    if (!root || !anchor) return;

    const margin = 8;
    const gap = 8;
    const anchorRect = anchor.getBoundingClientRect();
    const tooltipRect = root.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    let left = anchorRect.right + gap;
    if (left + tooltipRect.width > viewportWidth - margin) {
      left = anchorRect.left - tooltipRect.width - gap;
    }
    left = Math.max(margin, Math.min(left, viewportWidth - tooltipRect.width - margin));

    let top = anchorRect.top + (anchorRect.height - tooltipRect.height) / 2;
    top = Math.max(margin, Math.min(top, viewportHeight - tooltipRect.height - margin));

    root.style.left = `${left}px`;
    root.style.top = `${top}px`;
  };

  $effect(() => {
    if (!open || !anchor || !root) return;

    const frame = requestAnimationFrame(positionTooltip);
    const observer = new ResizeObserver(positionTooltip);
    observer.observe(root);
    window.addEventListener('resize', positionTooltip);
    window.addEventListener('scroll', positionTooltip, true);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', positionTooltip);
      window.removeEventListener('scroll', positionTooltip, true);
    };
  });
</script>

<div
  {id}
  bind:this={root}
  role="tooltip"
  class="tooltip-box"
  class:portrait={orientation === 'portrait'}
  class:landscape={orientation === 'landscape'}
  class:open
  style:width={tooltipSize ? `${tooltipSize.width}px` : null}
  style:height={tooltipSize ? `${tooltipSize.height}px` : null}
  onmouseenter={onEnter}
  onmouseleave={onLeave}
>
  {@render children?.()}
</div>

<style>
  .tooltip-box {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10;
    box-sizing: border-box;
    width: min(440px, calc(100vw - 16px));
    max-width: calc(100vw - 16px);
    max-height: calc(100vh - 16px);
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    background-color: #ffffff;
    color: black;
    font-size: 0.8rem;
    line-height: 1.4;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition:
      opacity 0.15s ease,
      visibility 0.15s ease;
  }

  .tooltip-box.open {
    pointer-events: auto;
    opacity: 1;
    visibility: visible;
    box-shadow: 0 0 0 1px black;
    border-radius: 5px;
  }

  .tooltip-box :global(.tooltip-content) {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
  }

  .tooltip-box.landscape :global(.tooltip-content) {
    flex-direction: column;
    align-items: stretch;
  }
</style>
