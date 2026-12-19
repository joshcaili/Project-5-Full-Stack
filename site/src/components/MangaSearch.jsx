import '../css/MangaSearch.css';

function MangaSearch({ query, onQueryChange }) {
  return (
    <input
      className="manga-search"
      type="search"
      placeholder="Search by title or author"
      aria-label="Search manga"
      value={query}
      onChange={(event) => onQueryChange(event.target.value)}
    />
  );
}

export default MangaSearch;
