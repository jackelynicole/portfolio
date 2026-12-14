import type { PageServerLoad } from './$types';
import type { Quote } from '../lib/components/TickerLine.svelte';
import { composeForecast, type OpenMeteoForecast, type Weather } from '../lib/data/weather';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
  const params = new URLSearchParams({
    latitude: '42.3314',
    longitude: '-83.0457',
    current: 'temperature_2m,apparent_temperature,weather_code,visibility',
    hourly: 'precipitation_probability,weather_code,dew_point_2m',
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'snowfall_sum',
      'wind_gusts_10m_max',
      'wind_direction_10m_dominant',
      'uv_index_max',
      'sunrise',
      'sunset',
      'daylight_duration',
      'moon_phase',
    ].join(','),
    timezone: 'America/New_York',
    past_days: '1', 
    forecast_days: '2',
    wind_speed_unit: 'mph',
    temperature_unit: 'fahrenheit',
    precipitation_unit: 'inch',
  });

  const quotes: Promise<Quote[]> = fetch('/api/quotes')
    .then((r) => (r.ok ? r.json() : []))
    .catch(() => []);

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) throw new Error(`Open-Meteo responded ${res.status}`);
    const raw: OpenMeteoForecast = await res.json();

    setHeaders({ 'cache-control': 'public, max-age=1800' }); 

    const weather: Weather = { sentences: composeForecast(raw) };
    return { weather, quotes };
  } catch (err) {
    console.error(err);
    return { weather: null, quotes };
  }
};