# AppStatusWidget

An application health status display widget.

## Installation

```jsx
import { AppStatusWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| apps | array | required | Array of application objects |

### app object shape

```js
{
  name: string,
  status: 'up' | 'down' | 'degraded',
  latency: number  // ms
}
```

## Usage

```jsx
<AppStatusWidget
  apps={[
    { name: 'API', status: 'up', latency: 45 },
    { name: 'Database', status: 'degraded', latency: 230 },
    { name: 'Cache', status: 'down', latency: null },
  ]}
/>
```

## Notes

- Shows app name, status badge, and latency
- Status badges: up (green), down (red), degraded (yellow)