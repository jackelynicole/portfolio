<script lang="ts">
  let now = $state<Date | null>(null);

  $effect(() => {
    now = new Date();
    const id = setInterval(() => (now = new Date()), 1000);
    return () => clearInterval(id);
  });

  function format(date: Date): string {
    const day = new Intl.DateTimeFormat('en-US', {
      weekday: 'long',
      month: 'long',
      day: '2-digit',
      year: 'numeric',
    })
      .format(date)
      .replace(',', '');

    const time = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).format(date);

    return `${day} ${time}`;
  }
</script>

<time class="lining-nums " datetime={now?.toISOString()}>
  {now ? format(now) : ''}
</time>