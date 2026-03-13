# ToastProvider / useToast

A toast notification system with context provider and hook for showing messages.

## Installation

```jsx
import { ToastProvider, useToast } from 'dashstudio';
```

## ToastProvider Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| children | ReactNode | required | Wrapped content |

## useToast Return Value

| Name | Type | Description |
|------|------|-------------|
| push | function | Add a new toast |

## push Function Signature

```js
push({ type, title, message })
```

- **type**: `'info'` | `'success'` | `'warning'` | `'error'`
- **title**: string - Toast header
- **message**: string - Toast body content

## Usage

```jsx
import { ToastProvider, useToast } from 'dashstudio';

function App() {
  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  );
}

function Dashboard() {
  const { push } = useToast();

  const handleSave = () => {
    saveData();
    push({ type: 'success', title: 'Saved', message: 'Changes saved successfully.' });
  };

  return <Button onClick={handleSave}>Save</Button>;
}
```

## Examples

### Different toast types
```jsx
push({ type: 'info', title: 'Info', message: 'Something happened' });
push({ type: 'success', title: 'Success', message: 'Operation completed' });
push({ type: 'warning', title: 'Warning', message: 'Check this carefully' });
push({ type: 'error', title: 'Error', message: 'Something failed' });
```

## Notes

- Toasts auto-dismiss after 4 seconds
- Maximum 5 toasts visible at once
- Toasts appear in bottom-right corner
- Each toast has a close button