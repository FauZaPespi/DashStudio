import { useState, useEffect } from 'react';
import { PixelIcon } from '../../utils/PixelIcon';

export function NoteCard({ note, onUpdate, onDelete, onPin }) {
  if (!note) return null;

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  useEffect(() => {
    setTitle(note?.title || '');
    setContent(note?.content || '');
  }, [note?.id]);

  function handleBlur() {
    if (title !== note.title || content !== note.content) {
      onUpdate?.(note.id, { title, content });
    }
  }

  return (
    <div className={`note-card${note.pinned ? ' note-card--pinned' : ''}`}>
      <div className="note-card__header">
        <input
          className="note-card__title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onBlur={handleBlur}
          placeholder="Untitled"
        />
        <div className="note-card__actions">
          <button
            className={`note-card__pin${note.pinned ? ' note-card__pin--active' : ''}`}
            onClick={() => onPin?.(note.id)}
            title={note.pinned ? 'Unpin' : 'Pin'}
          >
            <PixelIcon name="checkbox" size={14} />
          </button>
          <button
            className="note-card__delete"
            onClick={() => onDelete?.(note.id)}
            title="Delete"
          >
            <PixelIcon name="close" size={14} />
          </button>
        </div>
      </div>
      <textarea
        className="note-card__content"
        value={content}
        onChange={e => setContent(e.target.value)}
        onBlur={handleBlur}
        placeholder="Write something..."
        rows={4}
      />
    </div>
  );
}
