// src/App.jsx
import React, { useState } from 'react';
import Chat from './components/Chat.jsx';
import DatasetManager from './components/DatasetManager.jsx';
import { useDatasetManager } from './hooks/useDatasetManager.js';

function App() {
  const [currentView, setCurrentView] = useState('chat');
  const [config, dispatch] = useDatasetManager();

  const activeDataset = config.datasets[config.activeDatasetIndex];

  const toggleTheme = () => {
    dispatch({ type: 'TOGGLE_THEME' });
  };

  return (
    <div className="bg-gray-100 text-gray-800 min-h-screen font-sans dark:bg-gray-900 dark:text-gray-200">
      {/* Header */}
      <header className="bg-white shadow-md p-4 flex justify-between items-center dark:bg-gray-800">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <span className="text-4xl">🤖</span>
          <div>
            <h1 className="text-2xl font-bold">Kimi K2 Business Platform</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Single Agent • Multiple Datasets • Smart Context</p>
          </div>
        </div>

        {/* Status Display */}
        <div className="hidden md:flex space-x-6 text-sm">
          <div><span className="font-semibold">Model</span><br />{config.aiModel}</div>
          <div><span className="font-semibold">Active Dataset</span><br />{activeDataset.name}</div>
          <div><span className="font-semibold">Documents</span><br />{activeDataset.documents.length}</div>
          <div><span className="font-semibold">Cost</span><br />${config.costTracking.totalCost.toFixed(4)}</div>
        </div>

        {/* Navigation */}
        <nav className="flex items-center space-x-2">
          <button onClick={() => setCurrentView('chat')} className="px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Chat</button>
          <button onClick={() => setCurrentView('data')} className="px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Data Manager</button>
          <button onClick={toggleTheme} className="px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700">Toggle Theme</button>
        </nav>
      </header>

      {/* Mobile Status Bar */}
      <div className="md:hidden bg-gray-200 p-2 text-xs text-center dark:bg-gray-700">
        Model: <span className="font-semibold">{config.aiModel}</span>
        &nbsp;•&nbsp;
        Dataset: <span className="font-semibold">{activeDataset.name} ({activeDataset.documents.length})</span>
        &nbsp;•&nbsp;
        Cost: <span className="font-semibold">${config.costTracking.totalCost.toFixed(4)}</span>
      </div>

      {/* Main Content */}
      <main className="p-4">
        {currentView === 'chat' ? (
          <Chat />
        ) : (
          <DatasetManager />
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white shadow-inner p-3 text-xs text-gray-600 flex justify-between items-center dark:bg-gray-800 dark:text-gray-400">
        <div>
          © 2024 Kimi K2 Platform
          &nbsp;•&nbsp;
          Processing Mode: {config.processingMode}
          &nbsp;•&nbsp;
          Temperature: {config.temperature}
        </div>
        <div className="flex items-center space-x-4">
          <span>Sessions: {config.costTracking.sessionsRun}</span>
          <span>Tokens: {config.costTracking.totalTokensUsed.toLocaleString()}</span>
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${activeDataset.documents.length > 0 ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span>{activeDataset.documents.length > 0 ? 'Ready' : 'No Documents'}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
