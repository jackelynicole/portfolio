// export type Weather = {
//   today: { summary: string; high: number; low: number; gusts: number };
//   tomorrow: { summary: string; high: number; low: number };
// };

// const WMO: Record<number, string> = {
//   0: 'clear skies',
//   1: 'mostly clear',
//   2: 'partly cloudy',
//   3: 'overcast',

//   45: 'fog',
//   48: 'icy fog',

//   51: 'light drizzle',
//   53: 'drizzle',
//   55: 'heavy drizzle',

//   56: 'light freezing drizzle',
//   57: 'freezing drizzle',

//   61: 'light rain',
//   63: 'rain',
//   65: 'heavy rain',

//   66: 'light freezing rain',
//   67: 'heavy freezing rain',

//   71: 'light snow',
//   73: 'snow',
//   75: 'heavy snow',

//   77: 'snow grains',

//   80: 'light showers',
//   81: 'showers',
//   82: 'heavy showers',

//   85: 'light snow showers',
//   86: 'heavy snow showers',

//   95: 'thunderstorms',
//   96: 'thunderstorms with light hail',
//   99: 'thunderstorms with heavy hail',
// };

// export const describeCode = (code: number) => WMO[code] ?? 'mixed conditions';

export type Weather = { sentences: string[] };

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

export interface OpenMeteoForecast {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    weather_code: number;
    visibility: number;
  };
  hourly: {
    time: string[];
    precipitation_probability: number[];
    weather_code: number[];
    dew_point_2m: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    snowfall_sum: number[]; // inches
    wind_gusts_10m_max: number[];
    wind_direction_10m_dominant: number[];
    uv_index_max: number[];
    sunrise: string[];
    sunset: string[];
    daylight_duration: number[];
    moon_phase?: number[];
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const COMPASS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
const compass = (deg: number) => COMPASS[Math.round(deg / 45) % 8];

const hourOf = (iso: string) => Number(iso.slice(11, 13));
const ampm = (h: number) => `${h % 12 || 12}`;
const clock = (iso: string) => `${ampm(hourOf(iso))}:${iso.slice(14, 16)} ${hourOf(iso) < 12 ? 'AM' : 'PM'}`;
const hourLabel = (iso: string) => `${ampm(hourOf(iso))} ${hourOf(iso) < 12 ? 'AM' : 'PM'}`;

const inches = (n: number) => (n < 0.75 ? 'half an inch' : n < 1.5 ? 'an inch' : `${Math.round(n)} inches`);

const uvLabel = (uv: number) => (uv >= 11 ? 'extreme' : uv >= 8 ? 'very high' : uv >= 6 ? 'high' : null);

function moonName(p: number) {
  const near = (x: number) => Math.abs(p - x) < 0.03;
  if (near(0) || near(1)) return 'new moon';
  if (near(0.25)) return 'first quarter moon';
  if (near(0.5)) return 'full moon';
  if (near(0.75)) return 'last quarter moon';
  if (p < 0.25) return 'waxing crescent moon';
  if (p < 0.5) return 'waxing gibbous moon';
  if (p < 0.75) return 'waning gibbous moon';
  return 'waning crescent moon';
}

export function composeForecast(d: OpenMeteoForecast): string[] {
  const T = 1;
  const { current: cur, hourly: h, daily: day } = d;
  const out: string[] = [];

  const today = day.time[T];
  const nowIdx = h.time.findIndex((t) => t.startsWith(cur.time.slice(0, 13)));
  const dew = nowIdx >= 0 ? h.dew_point_2m[nowIdx] : 0;
  const code = cur.weather_code;
  const precipNow = code >= 51;

  let sky = (code === 45 || code === 48) && cur.visibility < 1609 ? 'dense fog' : describeCode(code);
  if (dew >= 65) sky += ' and muggy';
  const feels =
    Math.abs(cur.temperature_2m - cur.apparent_temperature) >= 5
      ? `, feels like ${Math.round(cur.apparent_temperature)}°`
      : '';
  out.push(`${cap(sky)}, ${Math.round(cur.temperature_2m)}°${feels}.`);

  const pmax = day.precipitation_probability_max[T];
  if (!precipNow) {
    let start = -1;
    if (nowIdx >= 0) {
      for (let i = nowIdx + 1; i < h.time.length && h.time[i].startsWith(today); i++) {
        if (h.precipitation_probability[i] >= 50) {
          start = i;
          break;
        }
      }
    }
    if (start >= 0) {
      const c = h.weather_code[start];
      const word = c >= 51 ? describeCode(c) : 'precipitation';
      out.push(`${cap(word)} ${pmax >= 60 ? 'likely' : 'possible'} around ${hourLabel(h.time[start])}.`);
    } else if (pmax >= 30) {
      out.push(`A ${pmax}% chance of precipitation.`);
    }
  }

  const snow = day.snowfall_sum[T];
  if (snow >= 0.5) out.push(`About ${inches(snow)} of snow expected.`);

  out.push(`High ${Math.round(day.temperature_2m_max[T])}°, low ${Math.round(day.temperature_2m_min[T])}°.`);

  const gusts = Math.round(day.wind_gusts_10m_max[T]);
  if (gusts >= 20) out.push(`${cap(compass(day.wind_direction_10m_dominant[T]))} winds up to ${gusts} mph.`);

  const uv = day.uv_index_max[T];
  const label = uvLabel(uv);
  if (label) out.push(`UV index ${Math.round(uv)}, ${label}.`);

  const mins = Math.round((day.daylight_duration[T] - day.daylight_duration[T - 1]) / 60);
  const delta = mins === 0 ? '' : `; ${Math.abs(mins)} minute${Math.abs(mins) === 1 ? '' : 's'} ${mins > 0 ? 'more' : 'less'} daylight than yesterday`;
  out.push(`Sunrise ${clock(day.sunrise[T])}, sunset ${clock(day.sunset[T])}${delta}.`);
  if (day.moon_phase?.[T] != null) out.push(`${cap(moonName(day.moon_phase[T]))}.`);

  const diff = day.temperature_2m_max[T + 1] - day.temperature_2m_max[T];
  const trend = diff >= 8 ? ' turns milder' : diff <= -8 ? ' turns colder' : '';
  out.push(`Tomorrow${trend}, ${describeCode(day.weather_code[T + 1])}, high ${Math.round(day.temperature_2m_max[T + 1])}°.`);

  return out;
}