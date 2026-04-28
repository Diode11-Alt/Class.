'use client';

import { useState } from 'react';
import { submitModuleProgress } from '@/app/actions';

export default function ModuleQuestions({ 
  moduleId, 
  questions, 
  isCompleted 
}: { 
  moduleId: string, 
  questions: any[], 
  isCompleted: boolean 
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(isCompleted);

  const checkAnswers = async () => {
    if (questions.length === 0) return;
    
    let allCorrect = true;
    for (const q of questions) {
      if ((answers[q.id] || '').trim().toLowerCase() !== q.answer.toLowerCase()) {
        allCorrect = false;
        break;
      }
    }

    if (allCorrect) {
      setFeedback('System Override Successful. All answers correct.');
      if (!alreadyCompleted) {
        setSubmitting(true);
        const result = await submitModuleProgress(moduleId);
        setSubmitting(false);
        if (result.success) {
          setAlreadyCompleted(true);
        } else {
          setFeedback('Answers correct, but failed to save progress: ' + result.error);
        }
      }
    } else {
      setFeedback('Access Denied. Incorrect answers detected.');
    }
  };

  if (questions.length === 0) {
    return (
      <div className="module-section">
        <h2>Completion</h2>
        {alreadyCompleted ? (
          <div className="answer-feedback success">✓ Module Completed</div>
        ) : (
          <button 
            className="btn-primary btn-submit-answers" 
            onClick={async () => {
              setSubmitting(true);
              const result = await submitModuleProgress(moduleId);
              setSubmitting(false);
              if (result.success) setAlreadyCompleted(true);
            }}
            disabled={submitting}
          >
            {submitting ? 'Processing...' : 'Mark as Complete'}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="module-section">
      <h2>Challenges</h2>
      <p className="challenge-desc">Complete the following challenges to verify your operational readiness.</p>
      
      <div className="questions-container">
        {questions.map((q, idx) => {
          const userAnswer = (answers[q.id] || '').trim().toLowerCase();
          const isCorrect = userAnswer === q.answer.toLowerCase();
          
          return (
            <div key={q.id} className={`question-card ${userAnswer && isCorrect ? 'correct' : ''} ${userAnswer && !isCorrect && feedback ? 'incorrect' : ''}`}>
              <div className="question-label">
                <span className="question-number">{idx + 1}</span>
                <span className="question-text">{q.text}</span>
              </div>
              <input 
                type="text" 
                className="question-input" 
                placeholder="Enter payload..." 
                value={answers[q.id] || ''}
                onChange={(e) => setAnswers(prev => ({...prev, [q.id]: e.target.value}))}
                disabled={alreadyCompleted}
              />
            </div>
          );
        })}
      </div>

      {!alreadyCompleted ? (
        <button 
          className="btn-primary btn-submit-answers" 
          onClick={checkAnswers}
          disabled={submitting}
        >
          {submitting ? 'Processing...' : 'Submit Answers'}
        </button>
      ) : (
        <div className="answer-feedback success">✓ Module Completed</div>
      )}
      
      {feedback && !alreadyCompleted && (
        <div className={`answer-feedback ${feedback.includes('Successful') ? 'success' : 'error'}`}>
          {feedback}
        </div>
      )}
    </div>
  );
}
