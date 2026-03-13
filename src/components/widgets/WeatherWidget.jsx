import { useState, useEffect } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

const WEATHER_CODES = {
  0: 'Clear',
  1: 'Partly Cloudy',
  2: 'Partly Cloudy',
  3: 'Partly Cloudy',
  45: 'Fog',
  48: 'Fog',
  51: 'Rain',
  53: 'Rain',
  55: 'Rain',
  61: 'Rain',
  63: 'Rain',
  65: 'Rain',
  66: 'Rain',
  67: 'Rain',
  71: 'Snow',
  73: 'Snow',
  75: 'Snow',
  77: 'Snow',
  80: 'Showers',
  81: 'Showers',
  82: 'Showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm',
  99: 'Thunderstorm',
};

function describeCode(code) {
  if (code in WEATHER_CODES) return WEATHER_CODES[code];
  if (code >= 1 && code <= 3) return 'Partly Cloudy';
  if (code >= 45 && code <= 48) return 'Fog';
  if (code >= 51 && code <= 67) return 'Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Showers';
  if (code >= 95 && code <= 99) return 'Thunderstorm';
  return 'Unknown';
}

export function WeatherWidget({ lat, lon, location, unit = 'celsius' }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWeather() {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled) {
          setWeather(data.current_weather);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchWeather();
    const id = setInterval(fetchWeather, 10 * 60 * 1000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [lat, lon]);

  const tempValue = weather
    ? unit === 'fahrenheit'
      ? `${((weather.temperature * 9) / 5 + 32).toFixed(1)} °F`
      : `${weather.temperature.toFixed(1)} °C`
    : null;

  return (
    <div className="weather-widget">
      <div className="weather-widget__header">
        <PixelIcon name="info" size={14} />
        <span className="weather-widget__title">{location ?? 'Weather'}</span>
      </div>
      {loading && (
        <div className="weather-widget__loading">Loading…</div>
      )}
      {!loading && error && (
        <div className="weather-widget__error">
          <PixelIcon name="warning" size={12} /> {error}
        </div>
      )}
      {!loading && !error && weather && (
        <div className="weather-widget__body">
          <div className="weather-widget__temp">{tempValue}</div>
          <div className="weather-widget__condition">{describeCode(weather.weathercode)}</div>
        </div>
      )}
    </div>
  );
}
