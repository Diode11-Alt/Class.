'use client';

import { useState } from 'react';
import { submitModuleProgress } from '@/app/actions';
import { CheckCircle2, XCircle, Shield, ArrowRight, Loader2 } from 'lucide-react';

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
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | null }>({ message: '', type: null });
  const [submitting, setSubmitting] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(isCompleted);

  const checkAnswers = async () => {
    if (questions.length === 0) return;
    
    setFeedback({ message: '', type: null });
    let allCorrect = true;
    for (const q of questions) {
      if ((answers[q.id] || '').trim().toLowerCase() !== q.answer.toLowerCase()) {
        allCorrect = false;
        break;
      }
    }

    if (allCorrect) {
      setFeedback({ message: 'Operational Readiness Confirmed. All answers verified.', type: 'success' });
      if (!alreadyCompleted) {
        setSubmitting(true);
        try {
          const result = await submitModuleProgress(moduleId);
          if (result.success) {
            setAlreadyCompleted(true);
          } else {
            setFeedback({ message: 'Verification successful, but failed to sync progress: ' + result.error, type: 'error' });
          }
        } catch (err) {
          setFeedback({ message: 'A critical error occurred during sync.', type: 'error' });
        } finally {
          setSubmitting(false);
        }
      }
    } else {
      setFeedback({ message: 'Verification Failed. One or more answers are incorrect.', type: 'error' });
    }
  };

  if (questions.length === 0) {
    return (
      <div className="bg-muted/50 border border-border rounded-sm p-8 text-center">
        <Shield className="h-12 w-12 text-accent mx-auto mb-4 opacity-50" />
        <h3 className="text-lg font-bold text-foreground mb-2">Finalize Briefing</h3>
        <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">This module is for information purposes. Mark it as complete to advance your operational status.</p>
        
        {alreadyCompleted ? (
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-green-50 text-green-700 font-bold text-sm border border-green-200">
            <CheckCircle2 className="h-5 w-5" />
            OPERATION COMPLETED
          </div>
        ) : (
          <button 
            className="inline-flex items-center gap-2 bg-accent text-background px-8 py-3 rounded-sm font-bold text-sm hover:bg-accent/80 transition-all disabled:opacity-50" 
            onClick={async () => {
              setSubmitting(true);
              const result = await submitModuleProgress(moduleId);
              setSubmitting(false);
              if (result.success) setAlreadyCompleted(true);
            }}
            disabled={submitting}
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'MARK AS COMPLETE'}
            {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground mb-1">Operational Challenges</h2>
          <p className="text-muted-foreground text-sm">Submit the correct flags to confirm your mastery of this intel.</p>
        </div>
        {alreadyCompleted && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-green-50 text-green-700 font-bold text-xs border border-green-200">
            <CheckCircle2 className="h-4 w-4" />
            ACCESS GRANTED
          </div>
        )}
      </div>
      
      <div className="space-y-4">
        {questions.map((q, idx) => {
          const userAnswer = (answers[q.id] || '').trim().toLowerCase();
          const isCorrect = alreadyCompleted || (userAnswer === q.answer.toLowerCase());
          
          return (
            <div key={q.id} className={`p-6 rounded-sm border transition-all ${
              alreadyCompleted 
                ? 'bg-green-500/10 border-green-500/20' 
                : 'bg-card border-border hover:border-accent'
            }`}>
              <div className="flex items-start gap-4">
                <div className={`h-8 w-8 rounded-sm flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  alreadyCompleted ? 'bg-green-600 text-white' : 'bg-foreground text-background'
                }`}>
                  {idx + 1}
                </div>
                <div className="flex-1 space-y-4">
                  <p className="text-foreground font-medium leading-relaxed">{q.text}</p>
                  <div className="relative">
                    <input 
                      type="text" 
                      className={`w-full bg-muted border rounded-sm px-4 py-3 text-sm font-mono transition-all outline-none text-foreground placeholder:text-muted-foreground ${
                        alreadyCompleted 
                          ? 'border-green-500/30 text-green-400' 
                          : 'border-border focus:border-accent focus:ring-1 focus:ring-accent/20'
                      }`}
                      placeholder={alreadyCompleted ? 'Flag captured' : 'Enter decrypted flag...'} 
                      value={alreadyCompleted ? q.answer : (answers[q.id] || '')}
                      onChange={(e) => setAnswers(prev => ({...prev, [q.id]: e.target.value}))}
                      disabled={alreadyCompleted}
                    />
                    {alreadyCompleted && <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-green-600" />}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {!alreadyCompleted && (
        <div className="flex flex-col items-center gap-6 pt-4">
          {feedback.message && (
            <div className={`w-full p-4 rounded-sm border flex items-center gap-3 text-sm font-medium animate-in fade-in slide-in-from-top-2 ${
              feedback.type === 'success' 
                ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                : 'bg-destructive/10 border-destructive/20 text-destructive'
            }`}>
              {feedback.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
              {feedback.message}
            </div>
          )}
          
          <button 
            className="w-full md:w-auto bg-foreground text-background px-10 py-4 rounded-sm font-bold text-sm hover:bg-foreground/80 transition-all shadow-lg shadow-black/10 flex items-center justify-center gap-2 disabled:opacity-50" 
            onClick={checkAnswers}
            disabled={submitting}
          >
            {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : 'VALIDATE MISSION STATUS'}
          </button>
        </div>
      )}
    </div>
  );
}
