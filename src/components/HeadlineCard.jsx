import { useState } from 'react';
import { useTopics } from '../hooks/useTopics';

export default function HeadlineCard({ headline }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState('');

  const { topics, addArticleToTopic } = useTopics();
  
  const topicOptions = Array.isArray(topics.data) ? topics.data : []; 

  function handleOpenModal() {
    console.log("Available Topic Options:", topicOptions);
    if (topicOptions.length > 0) {
      setSelectedTopicId(topicOptions[0].id);
    } else {
      setSelectedTopicId('');
    }
    setIsModalOpen(true);
  }

  function handleCloseModal() {
   if (!addArticleToTopic.isLoading) {
      setIsModalOpen(false);
    }
  }

  async function handleAddArticle(event) {
    event.preventDefault();
    if (!selectedTopicId) return;
    try {
      await addArticleToTopic.mutateAsync({
        topicId: selectedTopicId,
        article: headline 
      });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to add article:", error);
    }
  }

  return (
    <>
      <div className="card w-full bg-primary-content shadow-md mb-4">
        {headline.urlToImage && (
          <figure>
            <img src={headline.urlToImage} alt={headline.title} className="w-full h-48 object-cover" />
          </figure>
        )}
        <div className="card-body">
          <h2 className="card-title text-lg text-gray-800 font-bold">{headline.title}</h2>
          <div>
            <button
              onClick={handleOpenModal}
              className="btn btn-primary"
            >
              Add to Topic
            </button>
          </div>
          <p className="text-sm text-gray-400 mb-2">
            {new Date(headline.publishedAt).toLocaleDateString()} | {headline.source.name}
          </p>
          <p className="text-gray-600 mb-2">By {headline.author || 'Unknown Author'}</p>
          <p className="text-gray-800">{headline.description}</p>
          <a
            href={headline.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-blue-500 hover:underline"
          >
            Read more
          </a>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="modal modal-open"
          role="dialog"
          aria-modal="true"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleCloseModal();
          }}
        >
          <div className="modal-box max-w-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-xl">Add to Topic</h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleCloseModal}
                aria-label="Close add to topic modal"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="size-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>


            <form onSubmit={handleAddArticle} className="space-y-4">
              <label className="form-control w-full">
                <span className="label-text font-semibold mb-1">Choose a topic</span>
                <select
                  className="select select-bordered w-full mt-4 mb-6"
                  value={selectedTopicId}
                  onChange={(event) => setSelectedTopicId(event.target.value)}
                  required
                >
                  {topicOptions.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.title}
                    </option>
                  ))}
                </select>
              </label>


              <button
                type="submit"
                className="btn btn-primary w-full"
              >
                Add Article
              </button>
            </form>


            <div className="modal-action">
              <button
                type="button"
                className="btn"
                onClick={handleCloseModal}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
