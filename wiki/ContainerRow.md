# ContainerRow

A single Docker container row with status and action buttons.

## Installation

```jsx
import { ContainerRow } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| container | object | required | Container data |
| onStart | function | required | Called with container id to start |
| onStop | function | required | Called with container id to stop |
| onRestart | function | required | Called with container id to restart |

### container object shape

```js
{
  id: string,
  name: string,
  state: 'running' | 'stopped' | 'restarting' | 'exited',
  image: string,
  ports: string[]  // e.g., ['80:80', '443:443']
}
```

## Usage

```jsx
<ContainerRow
  container={{
    id: 'abc123',
    name: 'nginx',
    state: 'running',
    image: 'nginx:latest',
    ports: ['80:80']
  }}
  onStart={(id) => startContainer(id)}
  onStop={(id) => stopContainer(id)}
  onRestart={(id) => restartContainer(id)}
/>
```

## Notes

- Shows container name, state badge, image, ports
- Start button shown if container stopped
- Stop button shown if container running
- Restart button always available