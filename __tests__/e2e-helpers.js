export async function logInnerHTML(component) {
  const componentHTML = await component.innerHTML();
  console.log(componentHTML);
}

export async function loadMockSources({ page, delay = 0, status = 200 }) {
  await page.route('**/top-headlines/sources**', async (route) => {
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    const mockSources = JSON.parse(
      `{
          "status": "ok",
          "sources": [
            {
              "id": "source-id-1",
              "name": "Source 1 News"
            },
            {
              "id": "source-id-2",
              "name": "Source 2 News"
            }
          ]
        }`,
    );
    await route.fulfill({
      status: status,
      contentType: 'application/json',
      json: mockSources,
    });
  });
}

export async function loadMockHeadlines({ page, delay = 0, status = 200 }) {
  await page.route(`**/top-headlines?**`, async (route) => {
    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
    const mockHeadlines = JSON.parse(
      `{
          "status": "ok",
          "totalResults": 2,
          "articles": [
            {
              "source": {
                "id": "source-id-1",
                "name": "Source 1 News 1"
              },
              "author": "John Doe",
              "title": "Sample Headline 1",
              "description": "This is a sample description for headline 1.",
              "url": "https://example.com/sample-headline-1",
              "urlToImage": "https://example.com/image1.jpg",
              "publishedAt": "2025-01-01T12:00:00Z",
              "content": "Full content of sample headline 1."
            },
            {
              "source": {
                "id": "source-id-1",
                "name": "Source 1 News 2"
              },
              "author": "Jane Smith",
              "title": "Sample Headline 2",
              "description": "This is a sample description for headline 2.",
              "url": "https://example.com/sample-headline-2",
              "urlToImage": "https://example.com/image2.jpg",
              "publishedAt": "2025-01-02T15:30:00Z",
              "content": "Full content of sample headline 2."
            }
          ]
        }`,
    );
    await route.fulfill({
      status: status,
      contentType: 'application/json',
      json: mockHeadlines,
    });
  });
}

export async function mockTopicsApi(page) {
  const topics = [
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

  let topicCounter = 3;

  await page.route('**/topics**', async (route) => {
    const request = route.request();
    const method = request.method();
    const url = new URL(request.url());
    const segments = url.pathname.split('/').filter(Boolean);

    const send = (status, json) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        json,
      });

    if (segments[0] !== 'topics') {
      await route.continue();
      return;
    }

    if (method === 'GET' && segments.length === 1) {
      await send(200, { status: 'ok', topics });
      return;
    }

    if (method === 'POST' && segments.length === 1) {
      const body = request.postDataJSON() ?? {};
      const newTopic = {
        id: `topic-${topicCounter++}`,
        title: body.title,
        description: body.description,
      };
      topics.push(newTopic);
      await send(201, { status: 'ok', topic: newTopic });
      return;
    }

    if (segments.length === 2) {
      const topicId = segments[1];
      const index = topics.findIndex((topic) => topic.id === topicId);

      if (index === -1) {
        await send(404, { status: 'error', message: 'Topic not found' });
        return;
      }

      if (method === 'GET') {
        await send(200, {
          status: 'ok',
          topic: { ...topics[index], articles: [] },
        });
        return;
      }

      if (method === 'PATCH') {
        const body = request.postDataJSON() ?? {};
        topics[index] = { ...topics[index], ...body };
        await send(200, topics[index]);
        return;
      }

      if (method === 'DELETE') {
        topics.splice(index, 1);
        await send(200, { status: 'ok' });
        return;
      }
    }

    await send(404, { status: 'error', message: 'Not found' });
  });
}
