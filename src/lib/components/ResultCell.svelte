<script>
  let { isEmpty, position, isPole, isFastest, sprintPosition } = $props();

  let style = '';
  let display = position;

  let title;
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

  const badges = [
    { show: isPole, label: 'P', title: 'Pole' },
    { show: isFastest, label: 'F', title: 'Fastest lap' },
    { show: sprintPosition, label: sprintPosition, title: '' },
  ];

  if (Number(position)) {
    if (position === 1) {
      style = 'position-gold';
    } else if (position === 2) {
      style = 'position-silver';
    } else if (position === 3) {
      style = 'position-bronze';
    } else if (position > 10) {
      style = 'position-not-classified';
    } else if (position > 3) {
      style = 'position-midfield';
    } else {
      style = 'position-null';
    }
  } else {
    title = code[display];

    if (position === 'EX' || position === 'DSQ') {
      style = 'position-black';
    } else if (position === 'NC') {
      style = 'position-not-classified';
    } else if (position === 'DNQ' || position === 'DNPQ') {
      style = 'position-not-qualifed';
    } else if (position === 'DNF') {
      style = 'position-retire';
    } else if (position === 'DNS' || position === 'DNP') {
      style = 'position-dns';
    } else {
      style = 'position-null';
    }
  }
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
