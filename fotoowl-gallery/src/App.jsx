// Main App component
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MainLayout from './components/Layout/MainLayout';
import GalleryGrid from './components/Gallery/GalleryGrid';
import ActivityFeed from './components/Feed/ActivityFeed';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainLayout>
        <div className="app-container">
          <GalleryGrid />
          <ActivityFeed />
        </div>
      </MainLayout>
    </QueryClientProvider>
  );
}

export default App;

