import React, { useState } from 'react';

function ChatInput({ onSend }) {
  const [txt, setTxt] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!txt.trim()) return;
    onSend(txt);
    setTxt('');
  };

  return (
    <form className="chat-input" onSubmit={submit}>
      <textarea
        placeholder="Ask something..."
        value={txt}
        onChange={(e) => setTxt(e.target.value)}
      />
      <button>Send</button>
    </form>
  );
}

export default ChatInput;
