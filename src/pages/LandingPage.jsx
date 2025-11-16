import React from 'react';

function LandingPage({ onNewChat }) {
  return (
    <div className="landing-page">
      <h1 className='titles'>Lumibyte Chat Application</h1>
      <p className='description'>A stylish AI chat portal for creativity and insight.</p>
      <button onClick={onNewChat} className='start-button'>Start New Chat</button>
    </div>
  );
}

export default LandingPage;
