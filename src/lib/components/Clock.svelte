<script lang="ts">
  interface Props {
    showTime?: boolean;
  }

  const { showTime = true }: Props = $props();

  let now = $state<Date | null>(null);

  $effect(() => {
    now = new Date();
    const id = setInterval(() => (now = new Date()), showTime ? 1000 : 60_000);
    return () => clearInterval(id);
  });

  const dayFormatter = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  });

  const timeFormatter = new Intl.DateTimeFormat('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });

  function format(date: Date): string {
    const day = dayFormatter.format(date).replace(',', '');
    return showTime ? `${day} ${timeFormatter.format(date)}` : day;
  }
</script>

<time class="lining-nums" datetime={now?.toISOString()}>
  {now ? format(now) : ''}
</time>