
import React from 'react';
import { Lesson } from '../types';
import { LESSONS } from '../constants/lessons';

interface LessonSidebarProps {
  currentLessonId: string;
  onSelectLesson: (id: string) => void;
  completedLessons: string[];
}

const LessonSidebar: React.FC<LessonSidebarProps> = ({ 
  currentLessonId, 
  onSelectLesson,
  completedLessons 
}) => {
  return (
    <aside className="w-80 bg-[#0f172a] border-r border-slate-700 flex flex-col h-full">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-green-400">GSAP</span> Mastery Lab
        </h1>
        <p className="text-xs text-slate-400 mt-1">Master modern web animations step-by-step.</p>
      </div>
      
      <nav className="flex-grow overflow-y-auto p-4 space-y-2">
        {LESSONS.map((lesson) => {
          const isActive = lesson.id === currentLessonId;
          const isCompleted = completedLessons.includes(lesson.id);
          
          return (
            <button
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={`w-full text-left p-3 rounded-lg transition-all group flex items-start gap-3 ${
                isActive 
                  ? 'bg-blue-600/20 border border-blue-500/50' 
                  : 'hover:bg-slate-800/50 border border-transparent'
              }`}
            >
              <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold ${
                isCompleted 
                  ? 'bg-green-500 border-green-500 text-white' 
                  : isActive 
                    ? 'border-blue-400 text-blue-400' 
                    : 'border-slate-600 text-slate-600'
              }`}>
                {isCompleted ? '✓' : lesson.id}
              </div>
              <div>
                <div className={`text-sm font-semibold ${isActive ? 'text-blue-100' : 'text-slate-300 group-hover:text-white'}`}>
                  {lesson.title}
                </div>
                <div className="text-[10px] uppercase tracking-wider font-bold mt-1 text-slate-500">
                  {lesson.difficulty}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-slate-400">Your Progress</span>
          <span className="text-xs font-bold text-blue-400">
            {Math.round((completedLessons.length / LESSONS.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div 
            className="bg-blue-500 h-full transition-all duration-500" 
            style={{ width: `${(completedLessons.length / LESSONS.length) * 100}%` }}
          />
        </div>
      </div>
    </aside>
  );
};

export default LessonSidebar;
