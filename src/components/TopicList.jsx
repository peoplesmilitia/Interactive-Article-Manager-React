import { useState } from 'react';
import { Link } from 'react-router';
import { useTopics } from '../hooks/useTopics';
import TopicForm from './TopicForm'; 

export default function TopicList() {
  const { topics, addTopic, editTopic, deleteTopic } = useTopics();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentTopic, setCurrentTopic] = useState(null);


  function handleAddTopic() {
    // Open modal to add a new topic
    setCurrentTopic(null);
    setIsModalOpen(true);
  }

  function handleEditTopic(topic) {
    // Open modal to edit the selected topic
    setCurrentTopic(topic);
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    if (!addTopic.isLoading && !editTopic.isLoading) {
      setIsModalOpen(false);
      setCurrentTopic(null);
    }
  }

  async function handleSubmitTopic(formData) {
    // Handle adding or editing a topic
    try {
      if (currentTopic) {
        await editTopic.mutateAsync({ id: currentTopic.id, ...formData });
      } else {
        await addTopic.mutateAsync(formData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Submission failed:", error);
    }
  }

  async function handleDeleteTopic(topic) {
    // Handle deleting a topic
    if (window.confirm(`Are you sure you want to delete "${topic.title}"?`)) {
      await deleteTopic.mutateAsync(topic.id);
    }
  }

  
  if (topics.isLoading) {
    return <p>Loading topics...</p>;
  }

  if (topics.isError) {
    return (
      <div role="alert" className="alert alert-error">
        <span>Error loading topics: {topics.error.message}</span>
      </div>
    );
  }

  const fetchedTopics = Array.isArray(topics.data) ? topics.data : [];

  return (
    <>
      <div>
        <div className="inline-flex justify-between w-full mb-4">
          <h2 className="font-bold text-lg">Topics</h2>
          <button
            role="add-topic"
            className="btn btn-primary btn-sm"
            onClick={handleAddTopic}
            aria-label="Add new topic"
            title="Add new topic"
          >
            Add Topic
          </button>
        </div>

        {deleteTopic.isError && (
          <div role="alert" className="alert alert-error mb-4">
            <span>Failed to delete topic. Please try again.</span>
          </div>
        )}

      {fetchedTopics
          .filter((topic) => {
            if (String(topic.id).includes('article-url')) {
              console.warn("MALFORMED TOPIC FOUND - FILTERED OUT:", topic);
              return false;
            }
            return true;
          })
          .map((topic) => (
            <li
              key={topic.id}
              className="inline-flex justify-between items-center w-full mb-2 gap-2 p-2 border rounded hover:bg-base-200"
            >
              <Link
                to={`/topics/${topic.id}`}
                className="text-blue-500 hover:underline flex-1 text-left"
              >
                {topic.title}
              </Link>
              <div className="flex gap-2">
                <button
                  className="btn btn-ghost btn-xs"
                  onClick={() => handleEditTopic(topic)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-error btn-xs btn-outline"
                  onClick={() => handleDeleteTopic(topic)}
                  disabled={deleteTopic.isLoading}
                >
                  {deleteTopic.isLoading ? '...' : 'Remove'}
                </button>
              </div>
            </li>
          ))}
      </div>

      {/* Implement a modal to show the topic form */}
      {isModalOpen && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">
              {currentTopic ? 'Edit Topic' : 'Create Topic'}
            </h3>
            <TopicForm 
              key={currentTopic?.id || 'new-topic'}
              initialData={currentTopic} 
              onSubmit={handleSubmitTopic} 
              onCancel={handleCloseModal}
              isLoading={addTopic.isLoading || editTopic.isLoading}
            />
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={handleCloseModal}>close</button>
          </form>
        </dialog>
      )}
    </>
  );
}