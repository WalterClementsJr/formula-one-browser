<script>
  let { anchor, id, open, onEnter, onLeave, children } = $props();

  let root;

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
  class:open
  onmouseenter={onEnter}
  onmouseleave={onLeave}
>
  {@render children?.()}
</div>

<style>
  .tooltip-box {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 10;
    box-sizing: border-box;
    width: min(440px, calc(100vw - 16px));
    max-height: min(400px, calc(100vh - 16px));
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 6px 10px;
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
    border: 1px solid black;
    border-radius: 5px;
  }
</style>
