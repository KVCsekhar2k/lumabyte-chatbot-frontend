import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import ChatInput from './ChatInput';
import TableResponse from './TableResponse';
import AnswerFeedback from './AnswerFeedback';

function ChatWindow({ refreshSessions }) {
  const { sessionId } = useParams();
  const [session, setSession] = useState(null);

  // Load session using useCallback to avoid ESLint warning
  const loadSession = useCallback(async () => {
    try {
      const res = await fetch(`https://lumabyte-chatbot-backend.onrender.com/api/session/${sessionId}`);
      const data = await res.json();
      setSession(data);
    } catch (err) {
      console.error("Failed to load session", err);
    }
  }, [sessionId]);

  // Load session whenever ID changes
  useEffect(() => {
    loadSession();
  }, [loadSession]);

  // Send message function
  const sendMessage = async (question) => {
    try {
      const res = await fetch(`https://lumabyte-chatbot-backend.onrender.com/api/chat/${sessionId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });

      const message = await res.json();

      setSession((prev) =>
        prev
          ? { ...prev, messages: [...prev.messages, message] }
          : prev
      );

      refreshSessions();
    } catch (err) {
      console.error("Failed to send message", err);
    }
  };

  if (!session) {
    return <div className="loading-text">Loading session...</div>;
  }

  return (
    <div className="chat-window">
      <h3>{session.title}</h3>

      <div className="chat-messages">
        {session.messages.map((msg) => (
          <div key={msg.id} className="message-block">
            <div className="user-msg">{msg.question}</div>

            <div className="bot-msg">
              <p>{msg.answer.description}</p>
              <TableResponse table={msg.answer.table} />
              <AnswerFeedback />
            </div>
          </div>
        ))}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
}

export default ChatWindow;
