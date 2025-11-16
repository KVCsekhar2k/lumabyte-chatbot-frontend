import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import LandingPage from './pages/LandingPage';
import ThemeToggle from './components/ThemeToggle';

function App() {
  const [theme, setTheme] = useState('light');
  const [sessions, setSessions] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();
  const showSidebar = location.pathname.startsWith('/chat/');

  // Load sessions
  const loadSessions = async () => {
    const url = "https://lumabyte-chatbot-backend.onrender.com/api/sessions" 
    const res = await fetch(url);
    const data = await res.json();
    setSessions(data);
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const createNewSession = async () => {
    const chatsUrl = "https://lumabyte-chatbot-backend.onrender.com/api/new-chat"
    const res = await fetch(chatsUrl);
    const data = await res.json();
    loadSessions();
    navigate(`/chat/${data.id}`);
  };

  return (
    <div className={`app-container ${theme}`}>
      <header className="app-header">
        <h2 className="app-logo" onClick={() => navigate('/')}>Lumibyte Chat</h2>

        <div className="header-right">
          <button className="new-chat-btn" onClick={createNewSession}>+ New Chat</button>
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </header>

      <div className="app-body">
        {showSidebar && (
          <Sidebar
            sessions={sessions}
            onNewChat={createNewSession}
            onSelectSession={(id) => navigate(`/chat/${id}`)}
          />
        )}

        <main className="app-main">
          <Routes>
            <Route path="/" element={<LandingPage onNewChat={createNewSession} />} />
            <Route
              path="/chat/:sessionId"
              element={<ChatWindow refreshSessions={loadSessions} />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
