<script>
  let { isEmpty, position, isPole, isFastest, sprintPosition } = $props();

  const display = $derived(position);

  const code = {
    EX: 'Excluded',
    NC: 'Not Classified',
    DSQ: 'Disqualified',
    PL: 'Not a standard F1 finish‑status code',
    DNF: 'Did Not Finish',
    DNS: 'Did Not Start',
    DNQ: 'Did Not Qualify',
    DNPQ: 'Did Not Pre‑Qualify',
    DNP: 'Did Not Practice',
  };

  const badges = $derived([
    { show: isPole, label: 'P', title: 'Pole' },
    { show: isFastest, label: 'F', title: 'Fastest lap' },
    { show: sprintPosition, label: sprintPosition, title: '' },
  ]);

  const title = $derived(Number(position) ? undefined : code[display]);

  const style = $derived.by(() => {
    if (Number(position)) {
      if (position === 1) return 'position-gold';
      if (position === 2) return 'position-silver';
      if (position === 3) return 'position-bronze';
      if (position > 10) return 'position-not-classified';
      if (position > 3) return 'position-midfield';
      return 'position-null';
    }

    if (position === 'EX' || position === 'DSQ') return 'position-black';
    if (position === 'NC') return 'position-not-classified';
    if (position === 'DNQ' || position === 'DNPQ') return 'position-not-qualifed';
    if (position === 'DNF') return 'position-retire';
    if (position === 'DNS' || position === 'DNP') return 'position-dns';
    return 'position-null';
  });
</script>

{#if isEmpty}
  <td class="position-dns" title="Did not enter"></td>
{:else}
  <td class={style}>
    <!-- else content here -->
    <span class="line" {title}>
      {display}
      {#each badges as { show, label, title }}
        {#if show}
          <sup {title}>{label}</sup>
        {/if}
      {/each}
    </span>
  </td>
{/if}

<style>
  td {
    text-align: center;
    padding: 0.1rem 0.3rem;
  }
  span sup {
    font-weight: bold;
    text-decoration: underline;
  }
  span {
    font-size: 0.9em;
  }

  .position-gold {
    background-color: gold;
  }
  .position-silver {
    background-color: lightsteelblue;
  }
  .position-bronze {
    background-color: darksalmon;
  }
  .position-not-classified {
    background-color: antiquewhite;
  }
  .position-midfield {
    background-color: darkseagreen;
  }
  .position-null {
    background-color: mintcream;
  }
  .position-black {
    background-color: black;
    color: white;
  }
  .position-not-qualifed {
    background-color: wheat;
  }
  .position-retire {
    background-color: lightpink;
  }
  .position-dns {
    background-color: whitesmoke;
  }
</style>
