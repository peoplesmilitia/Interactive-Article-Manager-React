import { useState } from 'react';
import SourcePicker from '../components/SourcePicker';
import Headlines from '../components/Headlines';

export default function HeadlinesPage() {
  const [selectedSource, setSelectedSource] = useState('');
  return (<div className="flex flex-col md:flex-row h-[calc(100vh-64px)]">
    <aside className="flex flex-col md:w-64 w-full bg-base-200 p-4">
      <div>
        <h2 className="text-sm font-semibold mb-3">Sources</h2>
        <SourcePicker selectedSource={selectedSource} onSourceChange={setSelectedSource} />
      </div>
    </aside>
    <main className="flex-1 p-6 overflow-auto">
      <Headlines source={selectedSource} />
    </main>
  </div>);
}