
import React from 'react';
import { Gender } from '../types';

interface PersonaPanelProps {
  gender: Gender;
  isSpeaking?: boolean;
  isDigitalHumanActive?: boolean;
}

const PersonaPanel: React.FC<PersonaPanelProps> = ({ gender, isSpeaking, isDigitalHumanActive }) => {
  const avatarUrl = gender === 'Female' 
    ? "https://i.imgur.com/f1UMeGl.jpeg" 
    : "https://i.imgur.com/fa7ll3c.png";

  const didUrl = gender === 'Female'
    ? "https://studio.d-id.com/share?id=79fa977ca99d45477e58e453e68573d9"
    : "https://studio.d-id.com/share?id=5422ce8b916e966e8fb9598bd5dd0b4d";

  if (isDigitalHumanActive) {
    return (
      <div className="flex flex-col h-full w-full space-y-4 items-center">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Digital Human Active</span>
        </div>
        <div className="flex-1 w-full min-h-[400px] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white relative">
          <iframe 
            src={didUrl} 
            className="w-full h-full border-none"
            title="D-ID Digital Human"
            allow="microphone; camera"
          />
        </div>
        <p className="text-[10px] text-slate-400 font-medium max-w-[200px]">
          The Digital Human is powered by D-ID. You can interact with her/him directly for a more immersive experience.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center text-center space-y-6">
      <style>{`
        @keyframes voice-pulse {
          0%, 100% { height: 15%; opacity: 0.5; }
          50% { height: 70%; opacity: 1; }
        }
        .animate-voice-pulse {
          animation: voice-pulse 0.6s ease-in-out infinite;
        }
      `}</style>

      <div className="relative group">
        <div className={`w-48 h-48 rounded-full overflow-hidden border-[8px] transition-all duration-500 shadow-xl ${
          isSpeaking ? 'border-indigo-400 scale-105' : 'border-white'
        }`}>
          <img src={avatarUrl} alt="LingoPal Avatar" className="w-full h-full object-cover" />
          
          {/* Audio Visualizer Overlay */}
          {isSpeaking && (
            <div className="absolute inset-0 bg-indigo-600/20 backdrop-blur-[2px] flex items-center justify-center space-x-1 px-4">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1.5 bg-white rounded-full animate-voice-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}
        </div>

        <div className={`absolute -bottom-2 -right-2 p-2 rounded-xl text-white shadow-lg transition-colors duration-300 ${
          isSpeaking ? 'bg-emerald-500' : 'bg-indigo-600'
        }`}>
          {isSpeaking ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1-1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">LingoPal</h2>
        <p className="text-indigo-600 font-medium text-sm mt-1">
          {isSpeaking ? 'Speaking to you...' : 'Interactive AI Language Peer'}
        </p>
      </div>

      <div className="pt-8 w-full">
        <div className={`rounded-2xl p-4 border transition-all duration-300 ${
          isSpeaking ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'
        }`}>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
          <div className="flex items-center justify-center space-x-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isSpeaking ? 'bg-emerald-500' : 'bg-indigo-500'}`} />
            <span className="text-xs font-bold text-slate-600">
              {isSpeaking ? 'Voice Transmission Active' : 'Ready for Interaction'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaPanel;
