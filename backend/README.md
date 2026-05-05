# Backend Dev Server

This local development server provides mock API endpoints for the assignment application. There are two sets of endpoints supported.

## Setup and Run

```sh
cd backend
npm install
npm start
```

> **NOTE:** Both endpoints (NewsAPI and Topics) are located at http://localhost:3000


## NewsAPI Endpoints

See the official [NewsAPI documentation](https://newsapi.org/docs/endpoints/) for the shape of the data returned from each of the following.
  
| Method | Endpoint                                 | Description                                   |
|--------|------------------------------------------|-----------------------------------------------|
| `GET`  | `/v2/top-headlines?sources={source}`     | Top headlines from a specific source          |
| `GET`  | `/v2/top-headlines/sources`              | List available headline sources               |
| `GET`  | `/v2/everything?q={query}`               | Search all articles matching a query          |

## Topics CRUD Endpoints

The following table provides an overview of the endpoints available. See below for detailed information regarding the shape of the response and requst data required.

| Method  | Endpoint                         | Description                                           |
|---------|----------------------------------|-------------------------------------------------------|
| `GET`   | `/topics`                        | Retrieve all topics                                   |
| `GET`   | `/topics/:id`                    | Retrieve one topic (and its saved article references) |
| `POST`  | `/topics`                        | Create a new topic                                    |
| `PATCH` | `/topics/:id`                    | Update a topic's title/description                    |
| `DELETE`| `/topics/:id`                    | Delete a topic                                        |
| `POST`  | `/topics/:id/articles`           | Add an article to the topic                           |
| `DELETE`| `/topics/:id/articles/:articleId`| Remove an article from the topic                      |

### `GET /topics`

Returns an array of all existing topics (excluding articles).

**Response Data**
```json
{
  "status": "ok",
  "topics": [
    {
      "id": "topic-1",
      "title": "Software Development",
      "description": "Articles about software development."
    },
    {
      "id": "topic-2",
      "title": "AI Trends",
      "description": "Articles about artificial intelligence developments."
    }
  ]
}
```

**Throws**
500 - Failed to read database

### `GET /topics/:id`

Returns a single topic along including self-contained articles:

**Response Data**
```json
{
  "id": "topic-1",
  "title": "Software Development",
  "description": "Articles about software development.",
  "articles": [
    {
      "id": "article-uuid1",
      "source": {
        "id": "source-id1",
        "name": "Source Name 1"
      },
      "author": "Article Author 1",
      "title": "Article Title 1",
      "description": "Article description 1.",
      "url": "article-url-1",
      "urlToImage": "article-image-url-1",
      "publishedAt": "published time 1",
      "content": "Article 1 shortened content … [+xxxx chars]"
    },
    {
      "id": "article-uuid2",
      "source": {
        "id": "source-id1",
        "name": "Source Name 2"
      },
      "author": "Article Author 2",
      "title": "Article Title 2",
      "description": "Article description 2.",
      "url": "article-url-2",
      "urlToImage": "article-image-url-2",
      "publishedAt": "published time 2",
      "content": "Article 2 shortened content … [+xxxx chars]"
    }
  ]
```

**Throws**
500 - Failed to read database
404 - Failed to find topic

### `POST /topics`

Create a new topic with a unique id.

**Request Data**
```json
{
  "title": "New Topic Title",
  "description": "New topic description."
}
```

**Response Data**
```json
{
  "status": "ok",
  "topic": {
    "title": "New Topic Title",
    "description": "New topic description.",
    "id": "topic-06ab4d5f-7fca-4e4f-922d-b0414444208b",
    "articles": []
  }
}
```

**Throws**
500 - Failed to read database
500 - Failed to write to database
400 - Invalid JSON in request

### `PATCH /topics/:id`

Accepts a topic data object. Will update the existing topic and return it.

**Request Data**
```json
{
  "title": "A New Topic Title",
  "description": "Updated topic description."
}
```

**Response Data**
```json
{
  "status": "ok",
  "topic": {
    "title": "A New Topic Title",
    "description": "Updated topic description.",
    "id": "topic-06ab4d5f-7fca-4e4f-922d-b0414444208b",
    "articles": []
  }
}
```

**Throws**
500 - Failed to read database
500 - Failed to write to database
400 - Invalid JSON in request
404 - Failed to find topic

### `DELETE /topics/:id`

Deletes a topic.

**Response Data**
```json
{
  "status": "ok",
  "message": "Topic with id topic-06ab4d5f-7fca-4e4f-922d-b0414444208b deleted"
}
```

**Throws**
500 - Failed to read database
500 - Failed to write to database
404 - Failed to find topic

### `POST /topics/:id/articles`

Create a new article, with unique id, for the topic.

**Request Data**
```json
{
  "source": {
    "id": "source-id",
    "name": "Source Name"
  },
  "author": "Article Author",
  "title": "Article Title",
  "description": "Article description.",
  "url": "article-url",
  "urlToImage": "article-image-url",
  "publishedAt": "published time",
  "content": "Article shortened content … [+xxxx chars]"
}
```

**Response Data**
```json
{
  "status": "ok",
  "article": {
    "source": {
      "id": "source-id",
      "name": "Source Name"
    },
    "author": "Article Author",
    "title": "Article Title",
    "description": "Article description.",
    "url": "article-url",
    "urlToImage": "article-image-url",
    "publishedAt": "published time",
    "content": "Article shortened content … [+xxxx chars]",
    "id": "article-9e04ee44-7004-4eed-9491-a98399290780"
  }
}
```

**Throws**
500 - Failed to read database
500 - Failed to write to database
400 - Invalid JSON in request
404 - Failed to find topic

### `DELETE /topics/:id/articles/:id`

Deletes an article from a topic.

**Response Data**
```json
{
  "status": "ok",
  "message": "Article with id article-9e04ee44-7004-4eed-9491-a98399290780 deleted from topic topic-06ab4d5f-7fca-4e4f-922d-b0414444208b"
}
```

**Throws**
500 - Failed to read database
500 - Failed to write to database
404 - Failed to find topic
404 - Failed to find article