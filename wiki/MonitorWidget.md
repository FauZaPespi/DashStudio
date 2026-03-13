# MonitorWidget

A URL monitoring widget with status tracking and optional history sparkline.

## Installation

```jsx
import { MonitorWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| monitors | array | required | Array of monitor objects |
| onAdd | function | required | Called with URL when adding new monitor |
| onDelete | function | required | Called with id when deleting monitor |
| onToggle | function | required | Called with id when toggling monitor |

### monitor object shape

```js
{
  id: string,
  url: string,
  status: 'up' | 'down' | 'unknown',
  latency: number,
  history: boolean[]  // Optional: true=up, false=down
}
```

## Usage

```jsx
<MonitorWidget
  monitors={[
    { id: '1', url: 'https://example.com', status: 'up', latency: 45, history: [true, true, false, true] }
  ]}
  onAdd={(url) => addMonitor(url)}
  onDelete={(id) => deleteMonitor(id)}
  onToggle={(id) => toggleMonitor(id)}
/>
```

## Features

- Add/delete/toggle monitors
- Shows URL, status badge, latency
- Mini sparkline (Recharts) if history provided