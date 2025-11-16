import React from 'react';

function Sidebar({ sessions, onNewChat, onSelectSession }) {
  return (
    <aside className="sidebar">
      <button className="sidebar-new-chat" onClick={onNewChat}>
        + New Chat
      </button>

      <div className="session-list">
        {sessions.length === 0 ? (
          <p className="no-sessions">No previous sessions</p>
        ) : (
          sessions.map((s) => (
            <div
              key={s.id}
              className="session-item"
              onClick={() => onSelectSession(s.id)}
            >
              <strong>{s.title}</strong>
              <small>{new Date(s.createdAt).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
