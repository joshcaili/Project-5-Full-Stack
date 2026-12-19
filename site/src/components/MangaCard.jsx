import MangaDelete from './MangaDelete';
import MangaStatus from './MangaStatus';
import '../css/MangaCard.css';

function MangaCard({ manga, onStatusChange, onDelete, disabled }) {
  return (
    <li className="manga-card">
      <div className="cover">
        <p aria-hidden="true">{manga.title}</p>
        {manga.image && (
          <img key={manga.image} src={manga.image} alt="" onError={event => { event.target.hidden = true; }} />
        )}
      </div>
      <div className="manga-info">
        <h3>{manga.title}</h3>
        {manga.author && <p>{manga.author}</p>}
        <MangaStatus
          label={`Reading status for ${manga.title}`}
          value={manga.status}
          disabled={disabled}
          onChange={(status) => onStatusChange(manga.id, status)}
        />
      </div>
      <MangaDelete disabled={disabled} id={manga.id} title={manga.title} onDelete={onDelete} />
    </li>
  );
}

export default MangaCard;
