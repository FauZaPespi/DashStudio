# NoteCard

An inline-editable note card component.

## Installation

```jsx
import { NoteCard } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| note | object | required | Note data |
| onUpdate | function | required | Called with (id, { title, content }) on blur |
| onDelete | function | required | Called with id when delete clicked |
| onPin | function | required | Called with id when pin clicked |

### note object shape

```js
{
  id: string,
  title: string,
  content: string,
  pinned: boolean
}
```

## Usage

```jsx
<NoteCard
  note={{ id: '1', title: 'Shopping', content: 'Eggs, milk, bread', pinned: false }}
  onUpdate={(id, data) => updateNote(id, data)}
  onDelete={(id) => deleteNote(id)}
  onPin={(id) => togglePin(id)}
/>
```

## Features

- Inline title editing (input)
- Content editing (textarea)
- Pin button shows pinned state
- Delete button to remove note

## Notes

- onUpdate called on blur with new title/content if changed
- Pinned notes have accent border styling