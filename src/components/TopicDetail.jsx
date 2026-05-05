import { useParams } from 'react-router';
import { useTopics } from '../hooks/useTopics';

export default function TopicDetail() {
  const { topicId } = useParams();
  
  

  console.log("Current Topic ID from URL:", topicId);
  const { topic, removeArticleFromTopic } = useTopics(topicId);

  if (topic.isLoading) return <p className="p-4">Loading articles...</p>;

  if (topic.isError) {
    return (
      <div role="alert" className="alert alert-error p-4">
        <span>Error: {topic.error?.message}</span>
      </div>
    );
  }

  const rawData = topic.data;
  let allTopics = [];

  if (Array.isArray(rawData)) {
    allTopics = rawData;
  } else if (rawData?.topics && Array.isArray(rawData.topics)) {
    allTopics = rawData.topics;
  } else if (rawData && typeof rawData === 'object') {
    allTopics = [rawData];
  }

  const finalTopic = topic.data;
  
  const articles = finalTopic?.articles || [];

  async function handleRemoveArticle(articleId) {
    try {
      await removeArticleFromTopic.mutateAsync(articleId);
    } catch (err) {
      console.error("Failed to remove article:", err);
    }
  }

  if (!finalTopic) {
    return (
      <div className="p-4">
        <p className="text-error font-bold">Topic ID "{topicId}" not found.</p>
        <p className="text-xs mt-2">Check console (F12) to see what the API actually sent.</p>
      </div>
    );
  }

  return (
    <div className="p-4 text-left">
      <h2 className="text-2xl font-bold mb-2">{finalTopic.title}</h2>
      <p className="text-base-content/70 mb-6">{finalTopic.description}</p>

      {articles.length > 0 ? (
        <ul className="space-y-4">
          {articles.map((article) => (
            <li key={article.id} className="p-4 bg-base-100 border rounded-lg shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-500 hover:underline font-semibold block mb-1"
                  >
                    {article.title}
                  </a>
                  <div className="text-xs text-gray-500">
                    {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : 'No date'} — {article.author || 'Unknown Author'}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-ghost btn-xs text-error"
                  onClick={() => handleRemoveArticle(article.id)}
                  disabled={removeArticleFromTopic.isLoading}
                >
                  {removeArticleFromTopic.isLoading ? '...' : 'Remove'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 italic text-gray-400">No articles found for this topic.</p>
      )}
    </div>
  );
}