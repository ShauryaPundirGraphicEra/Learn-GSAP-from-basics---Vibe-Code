
import React, { useState } from 'react';
import { UserCode } from '../types';

interface CodeEditorProps {
  code: UserCode;
  onChange: (newCode: UserCode) => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ code, onChange }) => {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');

  const handleChange = (value: string) => {
    onChange({ ...code, [activeTab]: value });
  };

  const tabs = [
    { id: 'html', label: 'HTML', color: 'text-orange-400' },
    { id: 'css', label: 'CSS', color: 'text-blue-400' },
    { id: 'js', label: 'JS', color: 'text-yellow-400' },
  ] as const;

  return (
    <div className="flex flex-col h-full bg-[#1e293b] rounded-lg overflow-hidden border border-slate-700">
      <div className="flex bg-[#0f172a] border-b border-slate-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab.id
                ? `border-blue-500 bg-slate-800 ${tab.color}`
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex-grow relative">
        <textarea
          value={code[activeTab]}
          onChange={(e) => handleChange(e.target.value)}
          spellCheck={false}
          className="absolute inset-0 w-full h-full p-4 bg-transparent text-slate-300 fira-code text-sm resize-none focus:outline-none focus:ring-1 focus:ring-blue-500/50"
          placeholder={`Enter ${activeTab.toUpperCase()} code here...`}
        />
      </div>
    </div>
  );
};

export default CodeEditor;
