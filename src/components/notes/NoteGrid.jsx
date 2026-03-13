import { Button } from '../forms/Button';
import { PixelIcon } from '../../utils/PixelIcon';

export function NoteGrid({ notes, onCreate, children }) {
  return (
    <div className="note-grid">
      <div className="note-grid__header">
        <span className="note-grid__title">
          <PixelIcon name="file" size={16} />
          Notes
          {notes && notes.length > 0 && (
            <span className="note-grid__count">{notes.length}</span>
          )}
        </span>
        <Button variant="primary" size="sm" onClick={onCreate}>
          + New Note
        </Button>
      </div>
      <div className="note-grid__cards">
        {children}
      </div>
    </div>
  );
}
