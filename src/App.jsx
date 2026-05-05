import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet } from 'react-router'; 

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="app-container">
        <header className="p-4 bg-base-300">
          <h1 className="text-2xl font-bold">News Dashboard</h1>
        </header>
        
        <main className="p-4">
          <Outlet /> 
        </main>
      </div>
    </QueryClientProvider>
  );
}