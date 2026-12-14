<script>
  import {Utils} from '#lib/services/Utils.js';

  const {country, alpha2} = $props();

  // backup
  let flag;
  if (alpha2 === undefined || alpha2 === null) {
     flag = '🏁';
  } else {
    flag  = Utils.codeToEmoji(alpha2);
  }
</script>

<span title="{country}">{flag}</span>
