// Main layout component
import React from 'react';
import Header from './Header';
import ErrorBoundary from '../Common/ErrorBoundary';

const MainLayout = ({ children }) => {
  return (
    <ErrorBoundary>
      <div className="main-layout">
        <Header />
        <main className="main-content">{children}</main>
      </div>
    </ErrorBoundary>
  );
};

export default MainLayout;

