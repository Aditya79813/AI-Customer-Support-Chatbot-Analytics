import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('chat');

  return (
    <div className="app-container">
      <header>
        <h1 className="text-4xl font-bold">GigaSupport AI</h1>
        <p className="text-muted">Next-Gen Customer Support & Analytics</p>
      </header>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
          onClick={() => setActiveTab('chat')}
        >
          Customer Chat
        </button>
        <button
          className={`tab-btn ${activeTab === 'analytics' ? 'active' : ''}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics Dashboard
        </button>
      </div>

      <main>
        {activeTab === 'chat' ? <Chatbot /> : <Dashboard />}
      </main>

      <footer className="mt-12 text-center text-sm opacity-50">
        &copy; 2026 GigaTech Solutions. Powered by Ollama Mistral.
      </footer>
    </div>
  );
}

export default App;
