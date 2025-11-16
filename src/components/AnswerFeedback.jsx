import React, { useState } from 'react';

function AnswerFeedback() {
  const [feedback, setFeedback] = useState(null); // 'like' | 'dislike' | null

  return (
    <div className="answer-feedback">
      <span className="feedback-label">Helpful?</span>

      <button
        className={`feedback-btn ${feedback === 'like' ? 'active' : ''}`}
        onClick={() => setFeedback('like')}
      >
        👍
      </button>

      <button
        className={`feedback-btn ${feedback === 'dislike' ? 'active' : ''}`}
        onClick={() => setFeedback('dislike')}
      >
        👎
      </button>
    </div>
  );
}

export default AnswerFeedback;
