import React from 'react';
import { vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// ================================== Vitest Helpers ==================================

const mockTopics = {
  topics: [
    {
      id: 'topic-1',
      title: 'Software Development',
      description: 'Articles about software development.',
    },
    {
      id: 'topic-2',
      title: 'AI Trends',
      description: 'Articles about artificial intelligence developments.',
    },
  ],
};

const mockTopic = {
  topic: {
    id: 'topic-1',
    title: 'Topic 1',
    description: 'Articles about Topic 1.',
    articles: [
      {
        id: 'article-uuid1',
        source: {
          id: 'source-id1',
          name: 'Source Name 1',
        },
        author: 'Article Author 1',
        title: 'Article Title 1',
        description: 'Article description 1.',
        url: 'http://article-url-1',
        urlToImage: 'http://article-image-url-1.png',
        publishedAt: 'published time 1',
        content: 'Article 1 shortened content ... [+xxxx chars]',
      },
      {
        id: 'article-uuid2',
        source: {
          id: 'source-id1',
          name: 'Source Name 2',
        },
        author: 'Article Author 2',
        title: 'Article Title 2',
        description: 'Article description 2.',
        url: 'http://article-url-2',
        urlToImage: 'http://article-image-url-2.png',
        publishedAt: 'published time 2',
        content: 'Article 2 shortened content ... [+xxxx chars]',
      },
    ],
  },
};

const topicListInitialTopics = [
  {
    id: 'topic-1',
    title: 'Topic 1',
    description: 'Articles about Topic 1.',
  },
  {
    id: 'topic-2',
    title: 'Topic 2',
    description: 'Articles about Topic 2.',
  },
];

let topicListNextTopicId = 3;

export function resetTopicListMockState() {
  topicListNextTopicId = 3;
}

export function setupTopicListRouterMock() {
  vi.mock('react-router', async () => {
    const actual = await vi.importActual('react-router');
    return {
      ...actual,
      useNavigate: () => vi.fn(),
      useParams: () => ({}),
      Link: ({ to, children, ...props }) =>
        React.createElement('a', { href: to, ...props }, children),
    };
  });
}

export function setupTopicListUseTopicsMock() {
  vi.mock('../src/hooks/useTopics.js', async () => {
    const ReactModule = await import('react');

    return {
      useTopics: () => {
        const [topicsData, setTopicsData] = ReactModule.useState(topicListInitialTopics);

        const addTopic = {
          isPending: false,
          error: null,
          mutateAsync: vi.fn(async (formData) => {
            const newTopic = { id: `topic-${topicListNextTopicId++}`, ...formData };
            setTopicsData((previous) => [...previous, newTopic]);
            return newTopic;
          }),
        };

        const editTopic = {
          isPending: false,
          error: null,
          mutateAsync: vi.fn(async ({ id, ...updates }) => {
            let updatedTopic = null;
            setTopicsData((previous) =>
              previous.map((topic) => {
                if (topic.id !== id) return topic;
                updatedTopic = { ...topic, ...updates };
                return updatedTopic;
              })
            );
            return updatedTopic;
          }),
        };

        const deleteTopic = {
          isPending: false,
          error: null,
          mutateAsync: vi.fn(async (id) => {
            setTopicsData((previous) => previous.filter((topic) => topic.id !== id));
          }),
        };

        return {
          topics: {
            isLoading: false,
            isError: false,
            data: topicsData,
          },
          addTopic,
          editTopic,
          deleteTopic,
        };
      },
    };
  });
}

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
        gcTime: 0,
      },
      mutations: {
        retry: false,
      },
    },
  });
}

export function renderHookWithQueryClient(hook) {
  const queryClient = createTestQueryClient();
  const wrapper = ({ children }) =>
    React.createElement(QueryClientProvider, { client: queryClient }, children);

  const renderedHook = renderHook(hook, { wrapper });
  return { ...renderedHook, queryClient };
}

export function mockTopicFetch({
  delay = 0,
  status = 200,
  callback,
} = {}) {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async (input, init = {}) => {
    if (callback) {
      callback(input, init);
    }
    const url = typeof input === 'string' ? input : input?.url ?? '';
    const method = (init.method ?? 'GET').toUpperCase();

    const buildResponse = (payload) => ({
      ok: status >= 200 && status < 300,
      status,
      json: async () => payload,
      text: async () => JSON.stringify(payload),
    });

    if (url && url.endsWith('/topics') && method === 'GET') {
      if (delay > 0) {
        await new Promise((r) => setTimeout(r, delay));
      }
      return buildResponse(mockTopics);
    }

    if (url && url.endsWith('/topics/topic-1') && method === 'GET') {
      if (delay > 0) {
        await new Promise((r) => setTimeout(r, delay));
      }
      return buildResponse(mockTopic);
    }

    if (url && url.endsWith('/topics/topic-1') && method === 'PATCH') {
      const updates = init.body ? JSON.parse(init.body) : {};
      const updatedTopic = { ...mockTopic.topic, ...updates };
      return buildResponse(updatedTopic);
    }

    if (url && url.endsWith('/topics/topic-1') && method === 'DELETE') {
      return buildResponse({ success: true });
    }

    return {
      ok: false,
      status: 404,
      json: async () => ({}),
      text: async () => JSON.stringify({}),
    };
  });
}

export { mockTopics, mockTopic };
