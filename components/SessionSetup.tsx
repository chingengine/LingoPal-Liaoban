
import React, { useState } from 'react';
import { ProficiencyLevel, Language, Gender } from '../types';
import { LEVELS, LEVEL_LABELS, LANGUAGES } from '../constants';

interface SessionSetupProps {
  level: ProficiencyLevel;
  setLevel: (l: ProficiencyLevel) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  gender: Gender;
  setGender: (g: Gender) => void;
  digitalHuman: boolean;
  setDigitalHuman: (d: boolean) => void;
  onStart: () => void;
}

const SessionSetup: React.FC<SessionSetupProps> = ({ 
  level, setLevel, language, setLanguage, gender, setGender, digitalHuman, setDigitalHuman, onStart 
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/95 backdrop-blur-md p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-10 space-y-8 animate-in zoom-in-95 fade-in duration-500 border border-slate-100/50">
        
        {/* LingoPal Full Logo Section */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-40 h-24 relative flex items-center justify-center">
             <svg viewBox="0 0 240 80" className="w-full h-full drop-shadow-sm">
                <defs>
                  <linearGradient id="mainBubble" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#0891b2" />
                  </linearGradient>
                  <linearGradient id="leafGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#ea580c" />
                  </linearGradient>
                </defs>
                <path d="M45,15 Q75,15 75,40 Q75,65 55,65 L45,75 L45,65 Q15,65 15,40 Q15,15 45,15 Z" fill="url(#mainBubble)" />
                <path d="M28,28 Q50,28 50,44 Q50,60 38,60 L28,68 L28,60 Q18,60 18,44 Q18,28 28,28 Z" fill="#84cc16" opacity="0.9" />
                <path d="M28,38 C25,38 23,40 23,43 C23,44 23.5,45 24,45.5 C23.5,46 23,47 23,48 C23,51 25,53 28,53 L28,53 C31,53 33,51 33,48 C33,47 32.5,46 32,45.5 C32.5,45 33,44 33,43 C33,40 31,38 28,38 Z" fill="white" />
                <path d="M28,38 L28,53 M23,45.5 L33,45.5" stroke="#84cc16" strokeWidth="0.5" opacity="0.3" />
                <path d="M50,45 C50,30 65,30 65,45 C65,60 50,60 50,45" fill="#f97316" />
                <circle cx="57.5" cy="45" r="3" fill="white" opacity="0.5" />
                <path d="M57.5,45 Q57.5,25 65,15" stroke="#fb923c" strokeWidth="3" fill="none" />
                <path d="M65,15 Q75,5 90,10 Q95,25 80,30 Q70,25 65,15" fill="url(#leafGrad)" />
                <path d="M57.5,45 Q50,25 35,30 Q30,15 45,10 Q55,5 57.5,45" fill="url(#leafGrad)" />
                <text x="100" y="52" fontFamily="Inter, sans-serif" fontSize="32" fontWeight="800" fill="#000">LingoPal</text>
                <text x="100" y="75" fontFamily="Inter, sans-serif" fontSize="20" fontWeight="600" fill="#334155">聊伴</text>
                <circle cx="120" cy="22" r="6" fill="#0ea5e9" />
                <circle cx="117" cy="22" r="1" fill="white" />
                <circle cx="120" cy="22" r="1" fill="white" />
                <circle cx="123" cy="22" r="1" fill="white" />
             </svg>
          </div>
          
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-black text-[#0f172a] tracking-tight">Session Setup | 对话设置</h1>
            <p className="text-slate-400 text-sm font-medium italic">Configure your language journey</p>
          </div>
        </div>

        {/* Select Avatar Section */}
        <div className="space-y-4">
          <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest block pl-2">
            SELECT AVATAR | 选择形象
          </label>
          <div className="grid grid-cols-2 gap-5">
            <button 
              onClick={() => setGender('Female')}
              className={`relative group rounded-[2.5rem] overflow-hidden aspect-square border-[4px] transition-all duration-300 ${
                gender === 'Female' ? 'border-[#5b46e8] scale-[1.05] shadow-2xl shadow-indigo-200' : 'border-transparent hover:border-slate-100 opacity-70 grayscale-[20%]'
              }`}
            >
              <img 
                src="https://i.imgur.com/f1UMeGl.jpeg" 
                alt="Female Avatar" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center pb-4">
                <span className="text-white font-extrabold text-[12px]">Female | 活跃女孩</span>
              </div>
              {gender === 'Female' && (
                <div className="absolute top-4 right-4 w-7 h-7 bg-[#5b46e8] rounded-full flex items-center justify-center border-2 border-white shadow-lg scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>

            <button 
              onClick={() => setGender('Male')}
              className={`relative group rounded-[2.5rem] overflow-hidden aspect-square border-[4px] transition-all duration-300 ${
                gender === 'Male' ? 'border-[#5b46e8] scale-[1.05] shadow-2xl shadow-indigo-200' : 'border-transparent hover:border-slate-100 opacity-70 grayscale-[20%]'
              }`}
            >
              <img 
                src="https://i.imgur.com/fa7ll3c.png" 
                alt="Male Avatar" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center pb-4">
                <span className="text-white font-extrabold text-[12px]">Male | 阳光大男孩</span>
              </div>
              {gender === 'Male' && (
                <div className="absolute top-4 right-4 w-7 h-7 bg-[#5b46e8] rounded-full flex items-center justify-center border-2 border-white shadow-lg scale-110">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Digital Human Toggle */}
        <div className="bg-indigo-50/50 p-5 rounded-[2rem] border border-indigo-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-800">Digital Human Chat | 数字人聊天</span>
            <span className="text-[10px] text-indigo-600 font-bold uppercase tracking-widest">Powered by D-ID</span>
          </div>
          <button 
            onClick={() => setDigitalHuman(!digitalHuman)}
            className={`w-14 h-8 rounded-full transition-all relative ${digitalHuman ? 'bg-indigo-600' : 'bg-slate-300'}`}
          >
            <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${digitalHuman ? 'left-7 shadow-sm' : 'left-1'}`} />
          </button>
        </div>

        {/* Configuration Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">LANGUAGE | 语言选择</label>
            <div className="relative group">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full bg-[#f8fafc] border border-slate-100 rounded-[1.5rem] px-5 py-4 text-sm font-bold text-[#1e293b] appearance-none focus:outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all hover:bg-white hover:border-indigo-100 cursor-pointer"
              >
                {LANGUAGES.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 transition-transform group-hover:translate-y-[-40%]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">LEVEL | 语言水平</label>
            <div className="relative group">
              <select 
                value={level}
                onChange={(e) => setLevel(e.target.value as ProficiencyLevel)}
                className="w-full bg-[#f8fafc] border border-slate-100 rounded-[1.5rem] px-5 py-4 text-sm font-bold text-[#1e293b] appearance-none focus:outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all hover:bg-white hover:border-indigo-100 cursor-pointer"
              >
                {LEVELS.map(l => <option key={l} value={l}>{LEVEL_LABELS[l]}</option>)}
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 transition-transform group-hover:translate-y-[-40%]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button 
            onClick={onStart}
            className="w-full bg-[#5b46e8] hover:bg-[#4a38c7] text-white font-bold py-6 rounded-[2rem] shadow-[0_15px_30px_rgba(91,70,232,0.3)] transition-all active:scale-[0.97] text-lg flex items-center justify-center space-x-3 group"
          >
            <span className="tracking-tight">Start Conversation | 开始对话</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
};

export default SessionSetup;
