# Modal

A centered modal dialog with backdrop overlay for displaying focused content.

## Installation

```jsx
import { Modal } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| isOpen | boolean | required | Controls modal visibility |
| onClose | function | required | Called when backdrop clicked or close button pressed |
| title | string | required | Modal header title |
| children | ReactNode | - | Modal body content |
| footer | ReactNode | - | Modal footer actions |

## Usage

```jsx
<Modal
  isOpen={showModal}
  title="Confirm Action"
  onClose={() => setShowModal(false)}
>
  <p>Are you sure you want to proceed?</p>
</Modal>
```

## Examples

### With custom footer
```jsx
<Modal
  isOpen={isOpen}
  title="Save Changes"
  onClose={handleClose}
  footer={
    <>
      <Button variant="secondary" onClick={handleClose}>Cancel</Button>
      <Button variant="primary" onClick={handleSave}>Save</Button>
    </>
  }
>
  <p>Your changes will be saved to the database.</p>
</Modal>
```

### Form in modal
```jsx
<Modal isOpen title="New User" onClose={onClose}>
  <form onSubmit={handleSubmit}>
    <Input label="Name" value={name} onChange={setName} />
    <Input label="Email" type="email" value={email} onChange={setEmail} />
    <Button type="submit">Create User</Button>
  </form>
</Modal>
```

## Notes

- Pressing Escape key closes the modal
- Clicking backdrop calls onClose
- Modal is not rendered when isOpen is false