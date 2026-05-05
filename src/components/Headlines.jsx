import { useEffect, useState } from 'react';
import { fetchTopHeadlines } from '../api/news-api.js';
import HeadlineCard from './HeadlineCard.jsx';
import { useTopics } from '../hooks/useTopics'; // 1. Import your hook

export default function Headlines({ source }) {
  const [headlines, setHeadlines] = useState([]);
  const [error, setError] = useState(null);
  
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [targetTopicId, setTargetTopicId] = useState("");
  
  const { topics, addArticleToTopic } = useTopics(); 

  useEffect(() => {
    const fetchHeadlines = async () => {
      try {
        const data = await fetchTopHeadlines(source);
        setHeadlines(data);
        setError('');
      } catch (error) {
        setError(error.message);
      }
    };
    if (source) fetchHeadlines();
  }, [source]);

  const handleOpenModal = (article) => setSelectedArticle(article);
  const handleCloseModal = () => {
    setSelectedArticle(null);
    setTargetTopicId("");
  };

  const handleAddConfirm = async () => {
    if (!targetTopicId) return;
    try {
      await addArticleToTopic.mutateAsync({ 
        topicId: targetTopicId, 
        article: selectedArticle 
      });
      handleCloseModal();
    } catch (err) {
      console.error("Add failed", err);
    }
  };

  return (
    <>
      {!source ? (<div>Select a news source to see headlines</div>) : (
        error ? (
          <div role="alert" className="alert alert-error shadow-lg mb-4">
            <span>{error}</span>
          </div>
        ) : (
          <ul>
            {headlines.map((headline) => (
              <HeadlineCard 
                key={headline.url} 
                headline={headline} 
                onAddToTopic={() => handleOpenModal(headline)} 
              />
            ))}
          </ul>
        )
      )}

      {selectedArticle && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Add to Topic</h3>
            <p className="py-4">Choose a topic for: <strong>{selectedArticle.title}</strong></p>
            
            <select 
              className="select select-bordered w-full"
              value={targetTopicId}
              onChange={(e) => setTargetTopicId(e.target.value)}
            >
              <option value="">Pick a topic</option>
              {topics.data?.map(t => (
                <option key={t.id} value={t.id}>{t.title}</option>
              ))}
            </select>

            <div className="modal-action">
              <button className="btn btn-primary" onClick={handleAddConfirm} disabled={addArticleToTopic.isLoading}>
                {addArticleToTopic.isLoading ? 'Adding...' : 'Add Article'}
              </button>
              <button className="btn" onClick={handleCloseModal}>Cancel</button>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}