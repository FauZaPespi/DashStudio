# ConfirmationModal

A modal dialog for confirming user actions with cancel/confirm buttons.

## Installation

```jsx
import { ConfirmationModal } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| isOpen | boolean | required | Controls modal visibility |
| onClose | function | required | Called when cancel clicked or backdrop pressed |
| title | string | required | Modal header title |
| message | string | required | Confirmation message text |
| onConfirm | function | required | Called when confirm button clicked |
| confirmLabel | string | `'Confirm'` | Confirm button text |
| cancelLabel | string | `'Cancel'` | Cancel button text |
| variant | `'default'` \| `'danger'` | `'default'` | Danger variant shows red styling |

## Usage

```jsx
<ConfirmationModal
  isOpen={showConfirm}
  title="Delete Item"
  message="This action cannot be undone. Are you sure?"
  onConfirm={handleDelete}
  onClose={() => setShowConfirm(false)}
  confirmLabel="Delete"
  variant="danger"
/>
```

## Examples

### Simple confirmation
```jsx
<ConfirmationModal
  isOpen={confirmOpen}
  title="Log Out"
  message="Are you sure you want to log out?"
  onConfirm={handleLogout}
  onClose={() => setConfirmOpen(false)}
/>
```

## Notes

- Calls onConfirm then onClose when confirm clicked
- onClose always called (in finally block) even if onConfirm throws
- Danger variant styled with red accent for destructive actions