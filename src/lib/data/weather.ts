export type Weather = {
  today: { summary: string; high: number; low: number; gusts: number };
  tomorrow: { summary: string; high: number; low: number };
};

const WMO: Record<number, string> = {
  0: 'clear skies',
  1: 'mostly clear',
  2: 'partly cloudy',
  3: 'overcast',

  45: 'fog',
  48: 'icy fog',

  51: 'light drizzle',
  53: 'drizzle',
  55: 'heavy drizzle',

  56: 'light freezing drizzle',
  57: 'freezing drizzle',

  61: 'light rain',
  63: 'rain',
  65: 'heavy rain',

  66: 'light freezing rain',
  67: 'heavy freezing rain',

  71: 'light snow',
  73: 'snow',
  75: 'heavy snow',

  77: 'snow grains',

  80: 'light showers',
  81: 'showers',
  82: 'heavy showers',

  85: 'light snow showers',
  86: 'heavy snow showers',

  95: 'thunderstorms',
  96: 'thunderstorms with light hail',
  99: 'thunderstorms with heavy hail',
};

export const describeCode = (code: number) => WMO[code] ?? 'mixed conditions';