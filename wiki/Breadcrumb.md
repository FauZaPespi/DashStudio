# Breadcrumb

A navigation breadcrumb component showing the user's location in a hierarchy.

## Installation

```jsx
import { Breadcrumb } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| items | array | required | Array of breadcrumb items |

### item object shape

```js
{
  label: string,      // Display text
  onClick: function   // Optional click handler (last item has none)
}
```

## Usage

```jsx
<Breadcrumb items={[
  { label: 'Home', onClick: () => navigate('/') },
  { label: 'Products', onClick: () => navigate('/products') },
  { label: 'Item #123' }
]} />
```

## Examples

### Simple path
```jsx
<Breadcrumb
  items={[
    { label: 'Dashboard', onClick: goHome },
    { label: 'Reports', onClick: goReports },
    { label: 'Monthly Summary' }
  ]}
/>
```

## Notes

- Last item is non-clickable (current location)
- Clickable items render as buttons
- Separator (›) shown between items