import http from 'http';
import fs from 'fs';
import url from 'url';
import path from 'path';
import { randomUUID } from 'crypto';

const DATA_FILE = path.join(process.cwd(), 'sample-news.json');
const TOPICS_FILE = path.join(process.cwd(), 'topics.json');

// Helper functions to read the JSON databases
const readAPIDatabase = (callback) => {
  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    if (err) return callback(err);
    try {
      const db = JSON.parse(data);
      callback(null, db);
    } catch (parseErr) {
      callback(parseErr);
    }
  });
};

const readTopicsDatabase = (callback) => {
  fs.readFile(TOPICS_FILE, 'utf8', (err, data) => {
    if (err) return callback(err);
    try {
      const db = JSON.parse(data);
      callback(null, db);
    } catch (parseErr) {
      callback(parseErr);
    }
  });
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Add CORS headers for all requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight OPTIONS requests
  if (method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Set JSON response header for all responses
  res.setHeader('Content-Type', 'application/json');

  //================================ Define Topics endpoints
  // GET /topics - retrieve all topics, excluding their articles
  if (pathname === '/topics' && method === 'GET') {
    // GET /topics - retrieve all topics
    readTopicsDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
      }
      // Exclude articles from the response
      res.end(JSON.stringify({status: 'ok', topics: db.topics.map(({ articles, ...rest }) => rest) }));
    });
    return;
  }

  // GET /topics/:id - retrieve a specific topic
  const topicIdMatch = pathname.match(/^\/topics\/([a-zA-Z0-9-_]+)$/);
  if (topicIdMatch && method === 'GET') {
    const topicId = topicIdMatch[1];
   
    if (!topicId.startsWith('topic-')) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ error: `Invalid Topic ID format` }));
  }
    readTopicsDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
      }
      const topic = db.topics.find(t => t.id === topicId);
      if (!topic) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `Topic with id ${topicId} not found` }));
      }
      res.end(JSON.stringify({status: 'ok', topic}));
    });
    return;
  }

  // PATCH /topics/:id - update a specific topic
  if (topicIdMatch && method === 'PATCH') {
    const topicId = topicIdMatch[1];
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      let updatedData;
      try {
        updatedData = JSON.parse(body);
      } catch (parseErr) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: `Invalid JSON in request body - ${parseErr}` }));
      }

      readTopicsDatabase((err, db) => {
        if (err) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
        }
        const topicIndex = db.topics.findIndex(t => t.id === topicId);
        if (topicIndex === -1) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ error: `Topic with id ${topicId} not found` }));
        }

        // Update the topic with new data
        db.topics[topicIndex] = { ...db.topics[topicIndex], ...updatedData };

        // Write the updated topics back to the file
        fs.writeFile(TOPICS_FILE, JSON.stringify(db, null, 2), 'utf8', (writeErr) => {
          if (writeErr) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: 'Failed to write to topics database' }));
          }
          res.end(JSON.stringify({status: 'ok', topic: db.topics[topicIndex]}));
        });
      });
    });
    return;
  }

  // POST /topics - create a new topic
  if (pathname === '/topics' && method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      let newTopic;
      try {
        newTopic = JSON.parse(body);
      } catch (parseErr) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: `Invalid JSON in request body - ${parseErr}` }));
      }

      readTopicsDatabase((err, db) => {
        if (err) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
        }

        // Assign a new ID to the topic and empty articles array
        newTopic.id = `topic-${randomUUID()}`;
        newTopic.articles = [];
        db.topics.push(newTopic);

        // Write the updated topics back to the file
        fs.writeFile(TOPICS_FILE, JSON.stringify(db, null, 2), 'utf8', (writeErr) => {
          if (writeErr) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: 'Failed to write to topics database' }));
          }
          res.end(JSON.stringify({status: 'ok', topic: newTopic}));
        });
      });
    });
    return;
  }

  // Delete /topics/:id - delete a specific topic
  if (topicIdMatch && method === 'DELETE') {
    const topicId = topicIdMatch[1];
    readTopicsDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
      }
      const topicIndex = db.topics.findIndex(t => t.id === topicId);
      if (topicIndex === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `Topic with id ${topicId} not found` }));
      }

      // Remove the topic from the array
      db.topics.splice(topicIndex, 1);

      // Write the updated topics back to the file
      fs.writeFile(TOPICS_FILE, JSON.stringify(db, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: 'Failed to write to topics database' }));
        }
        res.end(JSON.stringify({status: 'ok', message: `Topic with id ${topicId} deleted`}));
      });
    });
    return;
  }

  // POST /topics/:id/articles - add an article to a topic
  const addArticleMatch = pathname.match(/^\/topics\/([a-zA-Z0-9-_]+)\/articles$/); 
  if (addArticleMatch && method === 'POST') {
    const topicId = addArticleMatch[1];
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      let articleData;
      try {
        articleData = JSON.parse(body);
      } catch (parseErr) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: `Invalid JSON in request body - ${parseErr}` }));
      }

      readTopicsDatabase((err, db) => {
        if (err) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
        }
        const topicIndex = db.topics.findIndex(t => t.id === topicId);
        if (topicIndex === -1) {
          res.statusCode = 404;
          return res.end(JSON.stringify({ error: `Topic with id ${topicId} not found` }));
        }

        // Assign a new ID to the article
        articleData.id = `article-${randomUUID()}`;
        // Add the article to the topic's articles array
        db.topics[topicIndex].articles.push(articleData);

        // Write the updated topics back to the file
        fs.writeFile(TOPICS_FILE, JSON.stringify(db, null, 2), 'utf8', (writeErr) => {
          if (writeErr) {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: 'Failed to write to topics database' }));
          }
          res.end(JSON.stringify({status: 'ok', article: articleData}));
        });
      });
    });
    return;
  }
  
  // DELETE /topics/:id/articles/:articleId - remove an article from a topic
  const deleteArticleMatch = pathname.match(/^\/topics\/([a-zA-Z0-9-_]+)\/articles\/([a-zA-Z0-9-_]+)$/); 
  if (deleteArticleMatch && method === 'DELETE') {
    const topicId = deleteArticleMatch[1];
    const articleId = deleteArticleMatch[2];

    readTopicsDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read topics database' }));
      }
      const topicIndex = db.topics.findIndex(t => t.id === topicId);
      if (topicIndex === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `Topic with id ${topicId} not found` }));
      }

      const articleIndex = db.topics[topicIndex].articles.findIndex(a => a.id === articleId);
      if (articleIndex === -1) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `Article with id ${articleId} not found in topic ${topicId}` }));
      }

      // Remove the article from the topic's articles array
      db.topics[topicIndex].articles.splice(articleIndex, 1);

      // Write the updated topics back to the file
      fs.writeFile(TOPICS_FILE, JSON.stringify(db, null, 2), 'utf8', (writeErr) => {
        if (writeErr) {
          res.statusCode = 500;
          return res.end(JSON.stringify({ error: 'Failed to write to topics database' }));
        }
        res.end(JSON.stringify({status: 'ok', message: `Article with id ${articleId} deleted from topic ${topicId}`}));
      });
    });
    return;
  }

  //================================ Define NewsAPI endpoints
  if (pathname === '/v2/top-headlines/sources' && method === 'GET') {
    // GET /v2/top-headlines/sources - retrieve all news sources
    readAPIDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read database' }));
      }
      res.end(JSON.stringify({status: 'ok', sources: db.sources}));
    });
  } else if (pathname.startsWith('/v2/top-headlines') && method === 'GET') {
    // GET /v2/top-headlines?sources={id} - retrieve headlines for a specific source
    const id = parsedUrl.query.sources; // Extract the id from the query parameters
    // Check for missing id
    if (!id) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Source ID is required' }));
    }
    readAPIDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read database' }));
      }

      const topHeadlines = db['top-articles'].filter(th => th.source.id === id);
      if (!topHeadlines || !topHeadlines.length) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `No top headlines found for source ${id}` }));
      }

      res.end(JSON.stringify({status: 'ok', totalResults: topHeadlines.length, articles: topHeadlines}));

    });
  } else if (pathname.startsWith('/v2/everything') && method === 'GET') {
    // GET /v2/everything?q={query} - retrieve headlines for a specific source
    let query = parsedUrl.query.q; // Extract the query from the URL
    // Check for missing query
    if (!query) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ error: 'Query parameter is required' }));
    }

    query = query.toLowerCase().trim();

    readAPIDatabase((err, db) => {
      if (err) {
        res.statusCode = 500;
        return res.end(JSON.stringify({ error: 'Failed to read database' }));
      }
      
      const articles = db.articles.filter(a => a.title?.toLowerCase().includes(query) || a.description?.toLowerCase().includes(query) || a.author?.toLowerCase().includes(query));
      if (!articles || !articles.length) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ error: `No articles found for query "${query}"` }));
      }

      res.end(JSON.stringify({status: 'ok', totalResults: articles.length, articles}));
    });
  } else {
    // Endpoint not found
    res.statusCode = 404;
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});