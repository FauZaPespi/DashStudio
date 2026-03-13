# UptimeWidget

A system uptime display widget.

## Installation

```jsx
import { UptimeWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| seconds | number | - | Uptime in seconds |
| uptime | string | - | Pre-formatted uptime string |

## Usage

```jsx
<UptimeWidget seconds={345600} />
<UptimeWidget uptime="4d 0h 0m" />
```

## Notes

- If seconds provided, formats to "Xd Xh Xm"
- If uptime string provided, displays directly