import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'; 

import './index.css';
import Dashboard from './components/Dashboard.jsx'; 
import HeadlinesPage from './pages/HeadlinesPage.jsx';
import TopicsPage from './pages/TopicsPage.jsx';
import TopicDetail from './components/TopicDetail.jsx';

const queryClient = new QueryClient();

async function handleAddArticle(event) {
  event.preventDefault();
  
  console.log("DEBUG: Attempting to add article:", headline.url);
  console.log("DEBUG: Target Topic ID:", selectedTopicId);
  
  if (!selectedTopicId) return;
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />}>
            <Route index element={<HeadlinesPage />} />
            <Route path="headlines" element={<HeadlinesPage />} />
            <Route path="topics" element={<TopicsPage />}>
              <Route path=":topicId" element={<TopicDetail />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider> 
  </StrictMode>,
);