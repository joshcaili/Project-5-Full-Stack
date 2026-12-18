import { useState } from 'react';
import MangaStatus from './MangaStatus';
import '../css/MangaAdd.css';

function MangaAdd({ onAdd, disabled }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState('Reading');
  const [showTitleError, setShowTitleError] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setShowTitleError(true);
      event.currentTarget.elements.namedItem('manga-title').focus();
      return;
    }

    const added = await onAdd(cleanTitle, author.trim(), status);
    if (!added) return;
    setTitle('');
    setAuthor('');
    setStatus('Reading');
  };

  return (
    <div className="manga-add">
      <p className="small-title">QUICK ADD</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="manga-title">Title</label>
        <input
          disabled={disabled}
          id="manga-title"
          required
          aria-invalid={showTitleError || undefined}
          aria-describedby={showTitleError ? 'manga-title-error' : undefined}
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
            setShowTitleError(false);
          }}
        />
        {showTitleError && <p id="manga-title-error" className="title-error">Enter a manga title.</p>}
        <label htmlFor="manga-author">Author (optional)</label>
        <input
          disabled={disabled}
          id="manga-author"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
        />
        <label htmlFor="manga-status">Reading status</label>
        <MangaStatus disabled={disabled} id="manga-status" value={status} onChange={setStatus} />
        <button type="submit" disabled={disabled}>Add manga</button>
      </form>
    </div>
  );
}

export default MangaAdd;
