import { useState } from 'react';
import '../css/Catalog.css';
import useCatalog from '../hooks/useCatalog';

export default function Catalog({ saved, onSave, disabled }) {
  const { data, loading, error, loadManga } = useCatalog();
  const [query, setQuery] = useState('');

  if (loading) return <p role="status"><span className="catalog-spinner" aria-hidden="true" /> Loading manga...</p>;
  if (error) return <p role="alert">{error} <button onClick={loadManga}>Retry</button></p>;
  if (data.length === 0) return <p role="status">No titles were returned. <button type="button" onClick={loadManga}>Reload</button></p>;

  function getCover(item) {
    if (!item.images || !item.images.jpg) return '';
    return item.images.jpg.image_url;
  }

  function isSaved(item) {
    for (const savedBook of saved) {
      if (savedBook.mal_id === item.mal_id) {
        return true;
      }
    }

    return false;
  }

  const term = query.trim().toLowerCase();
  const matches = data.filter(item => item.title.toLowerCase().includes(term));

  return (
    <section className="catalog">
      <div className="catalog-filter">
        <label>
          Filter catalog by title
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <p role="status">{matches.length} of {data.length} {data.length === 1 ? 'title' : 'titles'}</p>
      </div>
      {matches.length === 0 && <p>No matches. Try another title.</p>}
      <ul aria-label="Manga from MyAnimeList">
        {matches.map(item => (
          <li key={item.mal_id}>
            <div className="catalog-cover" aria-hidden="true">
              {item.title}
              {getCover(item) && (
                <img src={getCover(item)} alt="" onError={event => { event.target.hidden = true; }} />
              )}
            </div>
            <div>
              <strong>{item.title}</strong>
              <p>{(item.authors || []).map(author => author.name).join(' · ') || 'Author unknown'}</p>
            </div>
            {isSaved(item)
              ? <span>In my list</span>
              : <button type="button" disabled={disabled} onClick={() => onSave(item)}>Plan to read</button>}
          </li>
        ))}
      </ul>
    </section>
  );
}
