import '../css/Catalog.css';
import { getCover } from '../catalog';

export default function Catalog({ signedIn, catalog, query, setQuery, saved, onSave, disabled }) {
  const { data, loading, error, loadManga } = catalog;

  if (loading || error || data.length === 0) {
    return (
      <section className="catalog" aria-label="Manga catalog">
        <div className="catalog-message" role={error ? 'alert' : 'status'}>
          {loading && <span className="catalog-spinner" aria-hidden="true" />}
          {loading && <p>Loading manga...</p>}
          {error && <p>{error}</p>}
          {!loading && !error && <p>No titles were returned.</p>}
          {!loading && (
            <button type="button" onClick={loadManga}>
              {error ? 'Retry' : 'Reload'}
            </button>
          )}
        </div>
      </section>
    );
  }

  function goToLogin() {
    const email = document.getElementById('email');
    email.scrollIntoView({ block: 'center' });
    email.focus();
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
            {signedIn && isSaved(item) ? (
              <span>In my list</span>
            ) : (
              <button
                type="button"
                disabled={signedIn && disabled}
                onClick={signedIn ? () => onSave(item) : goToLogin}
              >
                {signedIn ? 'Plan to read' : 'Log in to save'}
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
