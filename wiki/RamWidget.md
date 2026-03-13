# RamWidget

A RAM/memory usage display widget with progress bar.

## Installation

```jsx
import { RamWidget } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| used | number | required | Used bytes |
| total | number | required | Total bytes |
| label | string | `'Memory'` | Display label |

## Usage

```jsx
<RamWidget used={8589934592} total={17179869184} />
```

## Notes

- Shows "X GB / Y GB" format
- Includes progress bar
- Bytes formatted to human-readable (GB, etc.)