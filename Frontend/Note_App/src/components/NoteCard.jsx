import { Link } from 'react-router-dom';

const formatDate = (dateValue) => {
  if (!dateValue) return 'No date';

  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return 'No date';

  return date.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export default function NoteCard({ note, onDelete, onTogglePin }) {
  const preview = note.content?.length > 160 ? `${note.content.slice(0, 160)}...` : note.content || '';

  return (
    <article className={`note-card ${note.isPinned ? 'pinned' : ''}`}>
      <div className="note-card-header">
        <div>
          {note.isPinned && <span className="pin-badge">Pinned</span>}
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => onTogglePin(note._id, note.isPinned)}
          title={note.isPinned ? 'Unpin note' : 'Pin note'}
          aria-label={note.isPinned ? 'Unpin note' : 'Pin note'}
        >
          {note.isPinned ? '📌' : '📍'}
        </button>
      </div>

      <h3>{note.title}</h3>
      <p className="note-preview">{preview || 'No content available.'}</p>

      <div className="note-meta">
        <span>{formatDate(note.createdAt)}</span>
      </div>

      <div className="note-card-actions">
        <Link to={`/notes/${note._id}`} className="secondary-btn small-btn">
          View
        </Link>
        <Link to={`/notes/${note._id}/edit`} className="secondary-btn small-btn">
          Edit
        </Link>
        <button type="button" className="danger-btn small-btn" onClick={() => onDelete(note._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
