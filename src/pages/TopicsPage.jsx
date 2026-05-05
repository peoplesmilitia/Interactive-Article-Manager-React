import { Outlet, useParams } from 'react-router';
import TopicList from '../components/TopicList';

export default function TopicsPage() {
  const { topicId } = useParams();

  return (
    <div className="flex h-[calc(100vh-64px)]">
      <aside className="w-64 bg-base-200 p-4">
        <TopicList />
      </aside>
      <main className="flex-1 p-6 overflow-auto">
        {topicId ? <Outlet /> : <p>Select a topic to view details</p>}
      </main>
    </div>
  );
}