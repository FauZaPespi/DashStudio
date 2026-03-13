# ChatInput

An auto-resizing text input for chat applications.

## Installation

```jsx
import { ChatInput } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| onSubmit | function | required | Called with message string when submitted |
| disabled | boolean | false | Disable input and submit button |
| placeholder | string | - | Placeholder text |

## Usage

```jsx
<ChatInput
  onSubmit={(message) => sendMessage(message)}
  placeholder="Type a message..."
/>
```

## Examples

### Disabled state
```jsx
<ChatInput
  onSubmit={handleSend}
  disabled={isLoading}
  placeholder="Sending..."
/>
```

## Notes

- Enter key submits message
- Shift+Enter adds newline without submitting
- Textarea auto-resizes up to ~200px height
- Empty messages are not submitted