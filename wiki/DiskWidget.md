# DiskWidget

A disk usage display widget with progress bar.

## Installation

```jsx
import { DiskWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| used | number | required | Used bytes |
| total | number | required | Total bytes |
| label | string | `'Disk'` | Display label |

## Usage

```jsx
<DiskWidget used={42000000000} total={100000000000} />
<DiskWidget used={42000000000} total={100000000000} label="Storage" />
```

## Notes

- Shows "X GB / Y GB" format
- Includes progress bar
- Bytes formatted to human-readable (GB, TB, etc.)