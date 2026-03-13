# ChatMessage

A chat message bubble component supporting user and assistant roles with markdown rendering.

## Installation

```jsx
import { ChatMessage } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| role | `'user'` \| `'assistant'` | required | Message sender role |
| content | string | required | Message content text |
| avatar | string | - | Optional avatar image URL |

## Usage

```jsx
<ChatMessage role="assistant" content="Hello, how can I help you today?" />
<ChatMessage role="user" content="I need help with **React** components." />
```

## Supported Formatting

- `**text**` → bold
- `` `code` `` → inline code
- `*text*` → italic

## Examples

### With avatar
```jsx
<ChatMessage
  role="assistant"
  content="Here's a code example: `console.log('hello')`"
  avatar="https://example.com/avatar.png"
/>
```

### Multiple messages
```jsx
<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
  <ChatMessage role="assistant" content="Welcome! How can I help?" />
  <ChatMessage role="user" content="Tell me about *React hooks*." />
  <ChatMessage role="assistant" content="Hooks let you use state and other React features in function components." />
</div>
```

## Notes

- User messages right-aligned with accent border
- Assistant messages left-aligned with card background
- Shows first letter of role as fallback if no avatar provided