# WeatherWidget

A weather display widget fetching from Open-Meteo API.

## Installation

```jsx
import { WeatherWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| lat | number | required | Latitude |
| lon | number | required | Longitude |
| location | string | - | Display location name |
| unit | `'celsius'` \| `'fahrenheit'` | `'celsius'` | Temperature unit |

## Usage

```jsx
<WeatherWidget lat={48.8566} lon={2.3522} location="Paris" unit="celsius" />
```

## Features

- Fetches from open-meteo.com (free, no API key)
- Shows current temperature
- Shows weather condition
- Auto-refreshes every 10 minutes

## Notes

- Requires network access
- Shows loading state while fetching
- Shows error if fetch fails