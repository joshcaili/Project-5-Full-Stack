import MangaCard from './MangaCard';
import '../css/MangaList.css';

function MangaList({ manga, isFiltered, onStatusChange, onDelete, disabled }) {
  if (manga.length === 0) {
    return <p>{isFiltered ? 'No manga match your filters.' : 'No manga to show.'}</p>;
  }

  return (
    <ul className="manga-list" aria-label="Manga list">
      {manga.map((item) => (
        <MangaCard
          key={item.id}
          disabled={disabled}
          manga={item}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default MangaList;
