import { useEffect, useState } from 'react';

import { parseCatalog } from '../catalog';

const url = 'https://api.tenrai.org/v1/top/manga?type=manga&filter=bypopularity&limit=12&sfw=true';

export default function useCatalog() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  function loadManga() {
    setError(null);
    setLoading(true);
    setAttempt(current => current + 1);
  }

  useEffect(() => {
    let ignore = false;

    async function getManga() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Could not load manga. Please retry.');

        const result = await response.json();
        const titles = parseCatalog(result);
        if (!ignore) setData(titles);
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    getManga();
    return () => {
      ignore = true;
    };
  }, [attempt]);

  return { data, loading, error, loadManga };
}
