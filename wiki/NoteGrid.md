# NoteGrid

A grid layout container for note cards with a create button.

## Installation

```jsx
import { NoteGrid } from 'dashstudio';
```

## Props

| Name | Type | Default | Description |
|------|------|---------|-------------|
| notes | array | - | Array of notes (for count display) |
| onCreate | function | required | Called when "New Note" button clicked |
| children | ReactNode | - | Note card components to render |

## Usage

```jsx
<NoteGrid notes={notes} onCreate={createNote}>
  {notes.map(note => (
    <NoteCard key={note.id} note={note} ... />
  ))}
</NoteGrid>
```

## Notes

- CSS grid layout with auto-fill
- Header with note count and "New Note" button
- Renders children (note cards) in grid