# MetricGauge

A generic metric gauge with progress bar.

## Installation

```jsx
import { MetricGauge } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| used | number | required | Current/used value |
| total | number | required | Total/maximum value |
| label | string | required | Metric label |
| unit | string | - | Unit of measurement |

## Usage

```jsx
<MetricGauge used={4500} total={10000} label="API Usage" unit="tokens" />
```

## Output

Shows "X / Y unit — N%" format, e.g., "4,500 / 10,000 tokens — 45%"

## Notes

- Uses ProgressBar component
- Shows percentage in header