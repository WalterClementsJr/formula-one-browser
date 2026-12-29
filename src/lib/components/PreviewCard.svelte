<script>
  let { imageSrc, imageAlt, children } = $props();
</script>

<div class="tooltip-card">
  <div class="tooltip-content">
    <img class="tooltip-image" src={imageSrc} alt={imageAlt} />
    <div class="tooltip-text">
      {@render children()}
    </div>
  </div>
</div>
