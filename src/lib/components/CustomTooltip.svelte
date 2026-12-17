<script>
	let { html, eid, visible, onTooltipEnter, onTooltipLeave } = $props();

	let root;

	const positionTooltip = () => {
		const anchor = root?.parentElement?.querySelector('.tooltip-trigger');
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
		if (!visible || html === undefined) return;

		const frame = requestAnimationFrame(positionTooltip);
		window.addEventListener('resize', positionTooltip);
		window.addEventListener('scroll', positionTooltip, true);

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('resize', positionTooltip);
			window.removeEventListener('scroll', positionTooltip, true);
		};
	});
</script>

<div
	id={eid}
	bind:this={root}
	role="tooltip"
	class="tooltip-box"
	class:open={visible && html !== undefined}
	onmouseenter={onTooltipEnter}
	onmouseleave={onTooltipLeave}
>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- This HTML is rendered by our own Svelte endpoint. -->
	{@html html ?? ''}
</div>

<style>
	.tooltip-box {
		position: fixed;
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
