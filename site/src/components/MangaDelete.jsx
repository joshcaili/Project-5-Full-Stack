import '../css/MangaDelete.css';

function MangaDelete({ id, title, onDelete, disabled }) {
  return (
    <button
      className="manga-delete"
      type="button"
      disabled={disabled}
      aria-label={`Delete ${title}`}
      onClick={() => onDelete(id)}
    >
      ×
    </button>
  );
}

export default MangaDelete;
