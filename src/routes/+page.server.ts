import type { PageServerLoad } from './$types';
import { describeCode, type Weather } from '../lib/data/weather';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
  const params = new URLSearchParams({
    latitude: '42.3314',
    longitude: '-83.0457',
    daily: 'temperature_2m_max,temperature_2m_min,wind_gusts_10m_max,weather_code',
    timezone: 'America/New_York',
    forecast_days: '2',
    wind_speed_unit: 'mph',
    temperature_unit: 'fahrenheit',
  });

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) throw new Error(`Open-Meteo responded ${res.status}`);
    const { daily } = await res.json();

    setHeaders({ 'cache-control': 'public, max-age=1800' }); // cache 30 min

    const weather: Weather = {
      today: {
        summary: describeCode(daily.weather_code[0]),
        high: Math.round(daily.temperature_2m_max[0]),
        low: Math.round(daily.temperature_2m_min[0]),
        gusts: Math.round(daily.wind_gusts_10m_max[0]),
      },
      tomorrow: {
        summary: describeCode(daily.weather_code[1]),
        high: Math.round(daily.temperature_2m_max[1]),
        low: Math.round(daily.temperature_2m_min[1]),
      },
    };
    return { weather };
  } catch (err) {
    console.error(err);
    return { weather: null };
  }
};