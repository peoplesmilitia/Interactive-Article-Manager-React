import { useEffect, useState } from 'react';
import { fetchTopHeadlineSources } from '../api/news-api.js';

export default function SourcePicker({ selectedSource, onSourceChange }) {
  const [sources, setSources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSources = async () => {
      try {
        const sources = await fetchTopHeadlineSources();
        setSources(sources);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSources();

  }, []);

  return (
    <>
      {loading ? (
        <div>Loading sources...</div>
      ) : error ? (
        <div role="alert" className="alert alert-error shadow-lg mb-4">
          <span>{error}</span>
        </div>
      ) : (
        <select
          className="select select-bordered w-full max-w-xs"
          value={selectedSource}
          onChange={e => {
            onSourceChange(e.target.value);
          }}
        >
          <option value="" disabled hidden key="default">
            Select a source
          </option>
          {sources.map(source => (
            <option key={source.id} value={source.id}>
              {source.name}
            </option>
          ))}
        </select>
      )}
    </>
  );
}