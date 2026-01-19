import React from 'react';
import { AuthProvider } from '../contexts/AuthContext';
import { AppContent } from './AppContent';
import { ErrorBoundary } from './components/ErrorBoundary';

// Main App Component
export default function App() {
  return (
    <ErrorBoundary variant="page">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}