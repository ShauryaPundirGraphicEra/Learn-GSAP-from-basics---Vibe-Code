
import React, { useState, useEffect, useCallback } from 'react';
import LessonSidebar from './components/LessonSidebar';
import CodeEditor from './components/CodeEditor';
import PreviewFrame from './components/PreviewFrame';
import { LESSONS } from './constants/lessons';
import { UserCode, Lesson } from './types';
import { getGeminiHint } from './services/geminiService';

const App: React.FC = () => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [userCode, setUserCode] = useState<UserCode>({
    html: LESSONS[0].initialHtml,
    css: LESSONS[0].initialCss,
    js: LESSONS[0].initialJs,
  });
  const [hint, setHint] = useState<string | null>(null);
  const [isGettingHint, setIsGettingHint] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const currentLesson = LESSONS[currentLessonIndex];

  const handleSelectLesson = useCallback((id: string) => {
    const index = LESSONS.findIndex(l => l.id === id);
    if (index !== -1) {
      setCurrentLessonIndex(index);
      setUserCode({
        html: LESSONS[index].initialHtml,
        css: LESSONS[index].initialCss,
        js: LESSONS[index].initialJs,
      });
      setHint(null);
      setShowSuccess(false);
    }
  }, []);

  const handleNext = () => {
    if (currentLessonIndex < LESSONS.length - 1) {
      handleSelectLesson(LESSONS[currentLessonIndex + 1].id);
    }
  };

  const handlePrev = () => {
    if (currentLessonIndex > 0) {
      handleSelectLesson(LESSONS[currentLessonIndex - 1].id);
    }
  };

  const checkSolution = () => {
    const js = userCode.js.toLowerCase();
    const isCorrect = currentLesson.solutionKeywords.every(keyword => 
      js.includes(keyword.toLowerCase())
    );

    if (isCorrect) {
      if (!completedLessons.includes(currentLesson.id)) {
        setCompletedLessons(prev => [...prev, currentLesson.id]);
      }
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } else {
      alert("Almost! Try to use the keywords: " + currentLesson.solutionKeywords.join(', '));
    }
  };

  const handleGetHint = async () => {
    setIsGettingHint(true);
    setHint(null);
    const result = await getGeminiHint(currentLesson, userCode);
    setHint(result);
    setIsGettingHint(false);
  };

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <LessonSidebar 
        currentLessonId={currentLesson.id} 
        onSelectLesson={handleSelectLesson}
        completedLessons={completedLessons}
      />
      
      <main className="flex-grow flex flex-col min-w-0">
        {/* Task Header */}
        <header className="p-6 bg-slate-900 border-b border-slate-800 flex justify-between items-start shrink-0">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-white mb-2">{currentLesson.title}</h2>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              {currentLesson.description}
            </p>
            <div className="bg-blue-600/10 border border-blue-500/30 rounded-lg p-3">
              <span className="text-blue-400 font-bold text-xs uppercase tracking-widest block mb-1">Your Mission:</span>
              <p className="text-blue-100 text-sm font-medium">{currentLesson.task}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              <button 
                onClick={handlePrev}
                disabled={currentLessonIndex === 0}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm font-medium hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handleNext}
                disabled={currentLessonIndex === LESSONS.length - 1}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-sm font-medium hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
            <button 
              onClick={checkSolution}
              className="px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-bold hover:bg-green-500 shadow-lg shadow-green-900/20 transition-all active:scale-95"
            >
              Check Solution
            </button>
          </div>
        </header>

        {/* Success Overlay */}
        {showSuccess && (
          <div className="absolute top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
            <span className="text-2xl">🎉</span>
            <div>
              <div className="font-bold">Challenge Completed!</div>
              <div className="text-xs opacity-90">Great job mastering {currentLesson.title}</div>
            </div>
          </div>
        )}

        {/* Workspace */}
        <div className="flex-grow flex gap-4 p-4 overflow-hidden">
          {/* Editor Side */}
          <div className="flex-1 flex flex-col gap-4 min-w-0">
            <div className="flex-grow min-h-0">
              <CodeEditor code={userCode} onChange={setUserCode} />
            </div>
            
            {/* AI Hint Section */}
            <div className="h-32 bg-slate-900 border border-slate-700 rounded-lg p-4 flex flex-col shrink-0">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                  AI Tutor Assistance
                </span>
                <button 
                  onClick={handleGetHint}
                  disabled={isGettingHint}
                  className="text-[10px] bg-purple-600/20 text-purple-400 border border-purple-500/30 px-2 py-1 rounded hover:bg-purple-600/30 transition-colors disabled:opacity-50"
                >
                  {isGettingHint ? 'Consulting...' : 'Get Hint'}
                </button>
              </div>
              <div className="text-sm text-slate-300 overflow-y-auto italic">
                {hint || (isGettingHint ? 'Thinking...' : 'Stuck? Ask the AI for a hint to point you in the right direction.')}
              </div>
            </div>
          </div>

          {/* Preview Side */}
          <div className="flex-1 min-w-0">
            <PreviewFrame code={userCode} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
