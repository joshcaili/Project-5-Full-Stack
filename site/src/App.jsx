import { supabase } from './supabase';
import { API_URL, request } from './api.js';
import AuthForm from './components/AuthForm';
import Catalog from './components/Catalog';
import useCatalog from './hooks/useCatalog';
import { getCover, matchCatalog } from './catalog';
import { useEffect, useState } from 'react';
import MangaAdd from './components/MangaAdd';
import MangaList from './components/MangaList';
import MangaSearch from './components/MangaSearch';
import MangaStatus from './components/MangaStatus';
import './css/App.css';

const api = '/api/manga';
const loginNotice = 'You’re logged in. You can now save manga.';

function App() {
  const [session, setSession] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!notice) return;
    if (notice === loginNotice) {
      const account = document.getElementById('account');
      account.scrollIntoView({ block: 'center' });
      account.focus();
    }

    const timer = setTimeout(() => setNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [notice]);

  async function logOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setNotice('Could not log out. Please try again.');
        return;
      }
      setNotice('You’ve successfully logged out.');
    } catch {
      setNotice('Could not log out. Please try again.');
    }
  }

  useEffect(() => {
    if (!supabase) return;

    // A login or logout can happen before the saved session arrives.
    let restoring = true;
    supabase.auth.getSession().then(({ data }) => {
      if (restoring) setSession(data.session);
    });

    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      restoring = false;
      setSession(nextSession);
    });

    return () => {
      restoring = false;
      data.subscription.unsubscribe();
    };
  }, []);

  const catalog = useCatalog();
  const [catalogQuery, setCatalogQuery] = useState('');
  const readerId = session ? session.user.id : 'visitor';

  return (
    <>
      <div className="account-notice" role="status">{notice}</div>
      <MangaPage
        key={readerId}
        session={session}
        showGuestPanel={!session && !notice}
        onLogin={() => setNotice(loginNotice)}
        logOut={logOut}
        catalog={catalog}
        catalogQuery={catalogQuery}
        setCatalogQuery={setCatalogQuery}
      />
    </>
  );
}

function MangaPage({
  session, showGuestPanel, onLogin, logOut, catalog, catalogQuery, setCatalogQuery
}) {
  const [manga, setManga] = useState([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    if (!session) return;
    let ignore = false;

    async function loadManga() {
      try {
        if (!API_URL) throw new Error('Missing API address');
        const response = await request(api);
        if (!response.ok) throw new Error();
        const items = await response.json();
        if (!Array.isArray(items)) throw new Error();
        if (!ignore) {
          setLoadFailed(false);
          setManga(items);
        }
      } catch {
        if (!ignore) setLoadFailed(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadManga();
    return () => { ignore = true; };
  }, [attempt, session]);

  function retryList() {
    setLoadFailed(false);
    setLoading(true);
    setAttempt(current => current + 1);
  }

  const disabled = !session || loading || saving || loadFailed;

  const searchText = query.trim().toLowerCase();
  const isFiltered = Boolean(searchText || statusFilter);
  const displayManga = manga.map(book => {
    const match = matchCatalog(book, catalog.data);
    if (!match) return book;
    return { ...book, mal_id: match.mal_id, image: getCover(match) || book.image };
  });
  const visibleManga = displayManga.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      (item.author || '').toLowerCase().includes(searchText);
    const matchesStatus = !statusFilter || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const entryLabel = manga.length === 1 ? 'entry' : 'entries';
  const count = isFiltered ? `${visibleManga.length} of ${manga.length}` : manga.length;

  async function save(method, url, body) {
    if (disabled) return false;
    setSaving(true);
    setSaveError('');
    try {
      const response = await request(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) throw new Error();
      if (method === 'DELETE') return true;
      return await response.json();
    } catch {
      setSaveError('Could not save your changes. Try again.');
      return false;
    } finally {
      setSaving(false);
    }
  }

  const addManga = async (title, author, status, mal_id) => {
    const newManga = await save('POST', api, { title, author, status, mal_id });
    if (!newManga) return false;
    setManga((current) => [...current, newManga]);
    return true;
  };

  const saveBook = (item) => {
    const authorNames = [];
    if (item.authors) {
      for (const author of item.authors) {
        authorNames.push(author.name);
      }
    }
    const author = authorNames.join(' · ');
    return addManga(item.title, author, 'Plan to read', item.mal_id);
  };

  const changeMangaStatus = async (id, status) => {
    const updated = await save('PATCH', api + '/' + id, { status });
    if (!updated) return;
    setManga((current) =>
      current.map((item) => (item.id === id ? updated : item))
    );
  };

  const deleteManga = async (id) => {
    const deleted = await save('DELETE', api + '/' + id);
    if (!deleted) return;
    setManga((current) => current.filter((item) => item.id !== id));
    if (manga.length === 1) {
      setQuery('');
      setStatusFilter('');
    }
  };

  return (
    <div className="app">
      <header className="top-bar">
        <p className="logo">Mangalist</p>
        {session && (
          <>
            <span>Logged in as {session.user.email}</span>
            <button type="button" onClick={logOut}>Log out</button>
          </>
        )}
      </header>

      {showGuestPanel && (
        <div className="guest-panel">
          <strong>Browsing as a guest</strong>
          <p>Log in to save titles and use Quick Add.</p>
        </div>
      )}

      {session && loading && <p role="status">Loading your list...</p>}
      {loadFailed && (
        <p role="alert">
          {API_URL ? 'Could not load your list.' : 'Set VITE_API_URL.'} <button onClick={retryList}>Retry list</button>
        </p>
      )}
      {saving && <p role="status">Saving changes...</p>}
      {saveError && <p role="alert">{saveError}</p>}
      <Catalog
        signedIn={Boolean(session)}
        catalog={catalog}
        query={catalogQuery}
        setQuery={setCatalogQuery}
        saved={displayManga}
        onSave={saveBook}
        disabled={disabled}
      />
      <main className="page-content">
        <aside className="profile" id="account" tabIndex={-1}>
          <div className="avatar" aria-hidden="true">MR</div>
          <h1>Manga Reader</h1>

          {!session && <AuthForm onLogin={onLogin} />}
          {session && <MangaAdd onAdd={addManga} disabled={disabled} />}
        </aside>

        <section className="list-area" aria-labelledby="list-title">
          <div className="list-heading">
            <h2 id="list-title">My manga</h2>
            {!supabase && <p role="alert">Set the Supabase URL and publishable key.</p>}
            {supabase && !session && <p className="list-count">Log in to view and save manga.</p>}
            {!loading && !loadFailed && <p className="list-count" role="status">{count} {entryLabel}</p>}
          </div>
          {manga.length > 0 && (
            <div className="list-filters">
              <MangaSearch query={query} onQueryChange={setQuery} />
              <MangaStatus
                label="Filter by reading status"
                value={statusFilter}
                onChange={setStatusFilter}
                includeAll
              />
            </div>
          )}
          {!loading && !loadFailed && (
            <MangaList
              disabled={disabled}
              manga={visibleManga}
              isFiltered={isFiltered}
              onStatusChange={changeMangaStatus}
              onDelete={deleteManga}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
