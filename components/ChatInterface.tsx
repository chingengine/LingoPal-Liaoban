
import React, { useRef, useEffect, useState } from 'react';
import { ChatMessage, LingoPalResponse, Gender } from '../types';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  isSpeaking: boolean;
  gender: Gender;
  digitalHuman: boolean;
  onSendMessage: (msg: string) => void;
  onReplayVoice: (text: string) => void;
  onViewFeedback: (response: LingoPalResponse) => void;
  onToggleDigitalHuman: () => void;
}

const VoiceWave: React.FC = () => {
  return (
    <div className="flex items-center space-x-1 h-6">
      {[0, 1, 2, 3, 4].map((i) => (
        <div 
          key={i} 
          className="w-1 bg-indigo-500 rounded-full animate-voice-bar"
          style={{ 
            height: '40%', 
            animationDelay: `${i * 0.1}s` 
          }}
        />
      ))}
    </div>
  );
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  messages, 
  isLoading, 
  isSpeaking,
  gender,
  digitalHuman,
  onSendMessage, 
  onReplayVoice, 
  onViewFeedback,
  onToggleDigitalHuman
}) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const aiAvatar = gender === 'Female' 
    ? "https://i.imgur.com/f1UMeGl.jpeg" 
    : "https://i.imgur.com/fa7ll3c.png";

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isSpeaking]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput('');
  };

  const handlePracticeClick = () => {
    onSendMessage("I'm ready for a practice task. Please review my previous errors and give me a scenario exercise.");
  };

  const handleEvaluateClick = () => {
    onSendMessage("/Evaluate");
  };

  const handleVoiceClick = () => {
    // If not in digital human mode, switch to it by default when voice is clicked
    if (!digitalHuman) {
      onToggleDigitalHuman();
    }
  };

  const lastAssistantResponse = [...messages].reverse().find(m => m.role === 'assistant')?.responseDetails;
  const isPracticeActive = lastAssistantResponse?.dashboard_data?.practice_mode_active;
  const isTaskCompleted = lastAssistantResponse?.dashboard_data?.task_completed;
  const isEvaluationActive = lastAssistantResponse?.dashboard_data?.evaluation_active;

  return (
    <div className="flex flex-col h-full bg-white xl:bg-[#F8FAFC]/50">
      <style>{`
        @keyframes voice-bar {
          0%, 100% { height: 20%; }
          50% { height: 100%; }
        }
        .animate-voice-bar {
          animation: voice-bar 0.8s ease-in-out infinite;
        }
        @keyframes avatar-pulse {
          0% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(79, 70, 229, 0); }
          100% { box-shadow: 0 0 0 0 rgba(79, 70, 229, 0); }
        }
        .animate-avatar-pulse {
          animation: avatar-pulse 1.5s infinite;
        }
      `}</style>

      {/* Chat Top Bar */}
      <div className="flex items-center justify-between p-5 bg-white border-b border-slate-100">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className={`w-12 h-12 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
              isSpeaking ? 'border-indigo-500 scale-105 animate-avatar-pulse shadow-indigo-100' : 'border-indigo-50 shadow-sm'
            }`}>
              <img src={aiAvatar} alt="LingoPal" className="w-full h-full object-cover" />
              {isSpeaking && (
                <div className="absolute inset-0 bg-indigo-500/20 flex items-center justify-center space-x-0.5 px-1">
                   {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1 bg-white rounded-full animate-voice-bar" style={{ animationDelay: `${i * 0.1}s`, height: '40%' }} />
                   ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-slate-800">LingoPal | 聊伴</h1>
            <div className="flex items-center space-x-2">
              <div className={`w-1.5 h-1.5 rounded-full ${isSpeaking ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-500'}`} />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {isEvaluationActive ? 'EVALUATION MODE' : isPracticeActive ? 'PRACTICE MODE ACTIVE' : digitalHuman ? 'DIGITAL HUMAN CHAT' : 'LIVE SESSION'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {isTaskCompleted && (
            <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl border border-emerald-100 flex items-center space-x-2 animate-bounce">
              <span className="text-[10px] font-black uppercase tracking-widest">Task Completed!</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          )}
          
          <button 
            onClick={onToggleDigitalHuman}
            className={`p-2.5 rounded-xl transition-all ${digitalHuman ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'}`}
            title="Toggle Digital Human View"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 xl:p-8 space-y-8 scroll-smooth"
      >
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            {msg.role === 'assistant' ? (
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl overflow-hidden border-2 border-indigo-50 shadow-sm mt-1">
                <img src={aiAvatar} alt="AI" className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="flex-shrink-0 w-10 h-10 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs mt-1 border-2 border-white shadow-sm">
                You
              </div>
            )}
            
            <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} max-w-[85%] xl:max-w-[70%]`}>
              <div className={`relative rounded-[1.5rem] p-5 shadow-sm border ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white border-transparent' 
                  : 'bg-white text-slate-700 border-slate-100'
              }`}>
                <p className={`text-[15px] leading-relaxed ${msg.role === 'assistant' ? 'mb-4' : ''}`}>
                  {msg.role === 'assistant' ? msg.responseDetails?.responses.spoken_response || msg.content : msg.content}
                </p>

                {msg.role === 'assistant' && (
                  <div className="flex flex-wrap gap-2 items-center">
                    <button 
                      onClick={() => onReplayVoice(msg.responseDetails?.responses.spoken_response || msg.content)}
                      className="flex items-center space-x-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-100 transition-all active:scale-95 shadow-sm"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.983 5.983 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.983 3.983 0 0013 10a3.983 3.983 0 00-1.172-2.828a1 1 0 010-1.415z" clipRule="evenodd" />
                      </svg>
                      <span>Replay Voice</span>
                    </button>

                    {msg.responseDetails && (
                      <button 
                        onClick={() => onViewFeedback(msg.responseDetails!)}
                        className="flex items-center space-x-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-xl text-xs font-bold hover:bg-amber-100 transition-all active:scale-95 shadow-sm"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                        </svg>
                        <span>View Feedback</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex items-center space-x-4 px-14">
             <div className="flex-shrink-0 w-8 h-8 rounded-xl overflow-hidden border-2 border-indigo-50 opacity-50">
               <img src={aiAvatar} alt="Thinking..." className="w-full h-full object-cover" />
             </div>
             <div className="flex items-center space-x-3 bg-slate-50 px-5 py-3 rounded-2xl border border-slate-100">
               <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Processing</span>
               <VoiceWave />
             </div>
          </div>
        )}
      </div>

      {/* Floating Multi-modal Input */}
      <div className="p-4 xl:p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-100/50 border border-slate-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex items-center justify-center p-4 border-b border-slate-50 space-x-6 xl:space-x-12">
            {[
              { id: 'practice', label: '场景练习 | Practice', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253', onClick: handlePracticeClick, active: isPracticeActive },
              { id: 'text', label: '文字输入 | Text Input', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z', active: !isPracticeActive && !isEvaluationActive },
              { id: 'voice', label: '', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z', isVoice: true, onClick: handleVoiceClick },
              { id: 'evaluate', label: '请求评估 | Evaluate', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4', onClick: handleEvaluateClick, active: isEvaluationActive },
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={tab.onClick}
                className={`flex flex-col items-center space-y-1 group transition-all ${tab.active ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
              >
                <div className={`p-2.5 rounded-2xl transition-all ${tab.isVoice ? (digitalHuman ? 'bg-indigo-600 text-white scale-125 shadow-lg' : 'bg-indigo-100 text-indigo-600 scale-125') : (tab.active ? 'bg-indigo-50' : 'bg-transparent group-hover:bg-slate-50')}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
                  </svg>
                </div>
                {tab.label && <span className="text-[10px] font-bold uppercase tracking-tighter">{tab.label}</span>}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-slate-50/50 flex items-center space-x-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              placeholder={isEvaluationActive ? "Start a new chat or request another evaluation..." : isPracticeActive ? "Reply to the scenario task..." : "Type here to chat with LingoPal..."}
              className="flex-1 bg-white border border-slate-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none text-slate-800 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="p-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 disabled:bg-slate-300 transition-all active:scale-[0.98]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
