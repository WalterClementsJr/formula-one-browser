<script>
  import '../../app.css';

  let { children } = $props();
</script>

<head>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
</head>

<nav>
  <a href="/">Home</a>
  <a href="/drivers">Drivers</a>
  <a href="/seasons">Seasons</a>
</nav>

{@render children()}
