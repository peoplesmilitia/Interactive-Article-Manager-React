import React from 'react';
import {
  describe,
  test,
  expect,
  beforeAll,
  beforeEach,
  afterEach,
  vi,
} from 'vitest';
import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
  within,
} from '@testing-library/react';
import {
  setupTopicListRouterMock,
  setupTopicListUseTopicsMock,
  resetTopicListMockState,
} from '../vitest-helpers.js';

setupTopicListRouterMock();
setupTopicListUseTopicsMock();

let TopicList;

beforeAll(async () => {
  ({ default: TopicList } = await import('../../src/components/TopicList.jsx'));
});

function renderTopicList() {
  return render(React.createElement(TopicList));
}

beforeEach(() => {
  resetTopicListMockState();
  vi.restoreAllMocks();
});

afterEach(() => {
  cleanup();
});

describe('TopicList', () => {
  // 1) create a new topic renders the new topic in the list
  // 2) edit a topic updates the topic in the list
  // 3) delete a topic removes the topic from the list
});
