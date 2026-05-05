import { waitFor, act } from '@testing-library/react';
import { vi, describe, expect, test, it, afterEach } from 'vitest';
import {
  mockTopicFetch,
  renderHookWithQueryClient,
  mockTopics,
  mockTopic,
} from '../vitest-helpers';
import { useTopics } from '../../src/hooks/useTopics';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('useTopics', () => {
  it('1) useTopics exposes all required TanStack Query objects', () => {
    mockTopicFetch();
    const { result, unmount } = renderHookWithQueryClient(() => useTopics());

    expect(result.current.topics).toBeDefined();
    expect(result.current.topic).toBeDefined();
    expect(result.current.addTopic).toBeDefined();
    expect(result.current.editTopic).toBeDefined();
    expect(result.current.deleteTopic).toBeDefined();
    expect(result.current.addArticleToTopic).toBeDefined();
    expect(result.current.removeArticleFromTopic).toBeDefined();
    unmount();
  });

  test('2) topics query fetches and sets topics correctly', async () => {
    let inputUrl = null;
    let called = false;
    const callback = (input) => {
      inputUrl = typeof input === 'string' ? input : input?.url;
      called = true;
    };

    mockTopicFetch({ callback });
    const { result, unmount } = renderHookWithQueryClient(() => useTopics());

    await waitFor(() => expect(called).toBe(true), { timeout: 2500 });
    await waitFor(() => expect(result.current.topics.isSuccess).toBe(true), {
      timeout: 2500,
    });

    expect(inputUrl).toContain('/topics');
    expect(result.current.topics.data).toEqual(mockTopics.topics);
    unmount();
  });

  test('3) topic query fetches and returns the correct topic by id', async () => {
    mockTopicFetch();

    const { result, unmount } = renderHookWithQueryClient(() =>
      useTopics('topic-1'),
    );

    await waitFor(() => expect(result.current.topic.isSuccess).toBe(true), {
      timeout: 2500,
    });

    expect(result.current.topic.data).toEqual(mockTopic.topic);
    unmount();
  });
  test('4) handles topics query errors correctly', async () => {
    mockTopicFetch({ status: 500 });

    const { result, unmount } = renderHookWithQueryClient(() => useTopics());

    await waitFor(() => expect(result.current.topics.isError).toBe(true), {
      timeout: 2500,
    });
    expect(result.current.topics.error).toBeInstanceOf(Error);
    expect(result.current.topics.error.message).toBe('Failed to fetch topics');
    unmount();
  });

  test('5) handles topic query errors correctly', async () => {
    mockTopicFetch({ status: 500 });

    const { result, unmount } = renderHookWithQueryClient(() =>
      useTopics('topic-1'),
    );

    await waitFor(() => expect(result.current.topic.isError).toBe(true), {
      timeout: 2500,
    });
    expect(result.current.topic.error).toBeInstanceOf(Error);
    expect(result.current.topic.error.message).toBe('Failed to fetch topic');
    unmount();
  });

  test('6) editTopic updates a topic by id', async () => {
    const requests = [];
    mockTopicFetch({
      callback: (input, init) => {
        requests.push({
          url: typeof input === 'string' ? input : input?.url,
          method: (init?.method ?? 'GET').toUpperCase(),
          body: init?.body,
        });
      },
    });

    const { result, unmount } = renderHookWithQueryClient(() => useTopics());

    await waitFor(() => expect(result.current.topics.isSuccess).toBe(true), {
      timeout: 2500,
    });

    let updatedTopic = null;
    await act(async () => {
      updatedTopic = await result.current.editTopic.mutateAsync({
        id: 'topic-1',
        title: 'Updated Topic 1',
      });
    });

    await waitFor(() => expect(result.current.editTopic.isSuccess).toBe(true), {
      timeout: 2500,
    });

    const patchRequest = requests.find(
      (request) =>
        request.method === 'PATCH' && request.url.endsWith('/topics/topic-1'),
    );

    expect(patchRequest).toBeDefined();
    expect(JSON.parse(patchRequest.body)).toEqual({ title: 'Updated Topic 1' });
    expect(updatedTopic).toEqual(
      expect.objectContaining({
        id: 'topic-1',
        title: 'Updated Topic 1',
      }),
    );
    unmount();
  });

  test('7) deleteTopic deletes a topic by id', async () => {
    const requests = [];
    mockTopicFetch({
      callback: (input, init) => {
        requests.push({
          url: typeof input === 'string' ? input : input?.url,
          method: (init?.method ?? 'GET').toUpperCase(),
        });
      },
    });

    const { result, unmount } = renderHookWithQueryClient(() => useTopics());

    await waitFor(() => expect(result.current.topics.isSuccess).toBe(true), {
      timeout: 2500,
    });

    await act(async () => {
      await result.current.deleteTopic.mutateAsync('topic-1');
    });

    await waitFor(
      () => expect(result.current.deleteTopic.isSuccess).toBe(true),
      {
        timeout: 2500,
      },
    );

    const deleteRequest = requests.find(
      (request) =>
        request.method === 'DELETE' && request.url.endsWith('/topics/topic-1'),
    );

    expect(deleteRequest).toBeDefined();
    unmount();
  });
});
