# DockerServicesWidget

A Docker services/containers status display widget.

## Installation

```jsx
import { DockerServicesWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| services | array | required | Array of service objects |
| onRefresh | function | required | Called when refresh button clicked |

### service object shape

```js
{
  name: string,
  state: 'running' | 'stopped' | 'restarting' | 'exited',
  image: string
}
```

## Usage

```jsx
<DockerServicesWidget
  services={[
    { name: 'nginx', state: 'running', image: 'nginx:latest' },
    { name: 'redis', state: 'stopped', image: 'redis:7' },
  ]}
  onRefresh={fetchServices}
/>
```

## Notes

- Shows list of services with state badges
- Refresh button to reload data
- State badges: running (green), stopped (red), restarting (yellow), exited (neutral)