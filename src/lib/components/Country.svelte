<script>
  import {Utils} from '#lib/services/Utils.js';

  const {country, alpha2} = $props();

  // backup
  let flag = $derived(
    alpha2 == null ? '🏁' :  Utils.codeToEmoji(alpha2)
  )

</script>

<span title="{country}">{flag}</span>
