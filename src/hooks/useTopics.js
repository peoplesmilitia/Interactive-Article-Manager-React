// Implement the following interface:
// {
//   topics: query,                   // query to fetch all topics
//   topic: query,                    // query to get a topic by ID
//   addTopic: mutation,              // mutation to add a new topic
//   editTopic: mutation,             // mutation to edit a topic by ID
//   deleteTopic: mutation,           // mutation to delete a topic by ID
//   addArticleToTopic: mutation,     // mutation to add an article to a topic
//   removeArticleFromTopic: mutation // mutation to remove an article from a topic
// }

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { TOPICS_URL as API_URL } from '../config.sample.js';

const useTopics = (id = null) => {
  const queryClient = useQueryClient();
  const isValidTopicId = id && id.startsWith('topic-');
  // 1. Fetch all topics
  const topicsQuery = useQuery({
    queryKey: ['topics'],
    queryFn: async () => {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch topics');
      const json = await res.json();
      return json.topics || json; 
    },
  });

  // 2. Get a single topic by ID
  const topicQuery = useQuery({
    queryKey: ['topics', id],
    queryFn: async () => {
      const url = `${API_URL}/${id}`;
      console.log("Fetching from URL:", url);
      const res = await fetch(`${API_URL}/${id}`);
      if (!res.ok) throw new Error('Failed to fetch topic');
      const json = await res.json();
      return json.topic; 
    },
    enabled: !!isValidTopicId,
  });

  // 3. Add Topic
  const addTopicMutation = useMutation({
    mutationFn: (newTopic) => fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newTopic, articles: [] }),
    }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['topics'] }),
  });

  // 4. Edit Topic
  const editTopicMutation = useMutation({
    mutationFn: (updatedTopic) => fetch(`${API_URL}/${updatedTopic.id}`, {
      method: 'PATCH', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedTopic),
    }).then((res) => res.json()),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['topics'] });
      queryClient.invalidateQueries({ queryKey: ['topics', data.topic?.id || id] });
    },
  });

  // 5. Delete Topic 
  const deleteTopicMutation = useMutation({
    mutationFn: (id) => fetch(`${API_URL}/${id}`, { method: 'DELETE' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['topics'] }),
  });

  // 6. Add Article to Topic 
  const addArticleMutation = useMutation({
    mutationFn: async ({ topicId, article }) => {
      const res = await fetch(`${API_URL}/${topicId}/articles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(article),
      });
      if (!res.ok) throw new Error('Failed to add article');
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['topics'] });
      queryClient.invalidateQueries({ queryKey: ['topics', variables.topicId] });
    },
  });

  // 7. Remove Article from Topic
 const removeArticleFromTopicMutation = useMutation({
  mutationFn: async (articleId) => {
    const res = await fetch(`${API_URL}/${id}/articles/${articleId}`, { method: 'DELETE' });
    if (!isValidTopicId) throw new Error("Invalid Topic ID context");
    return res.json();
  },
  onMutate: async (articleId) => {
    await queryClient.cancelQueries({ queryKey: ['topics', id] });
    const previousTopic = queryClient.getQueryData(['topics', id]);

    queryClient.setQueryData(['topics', id], (old) => ({
      ...old,
      articles: old.articles.filter((a) => a.id !== articleId),
    }));

    return { previousTopic }; 
  },
  onError: (err, articleId, context) => {
    queryClient.setQueryData(['topics', id], context.previousTopic);
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['topics', id] });
  },
});

  return {
    topics: topicsQuery,               
    topic: topicQuery,                 
    addTopic: addTopicMutation,        
    editTopic: editTopicMutation,
    deleteTopic: deleteTopicMutation,
    addArticleToTopic: addArticleMutation,
    removeArticleFromTopic: removeArticleFromTopicMutation,
  };
};

export { useTopics };