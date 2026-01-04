
import React from 'react';
import { LingoPalResponse } from '../types';

interface FeedbackPanelProps {
  lastResponse?: LingoPalResponse;
  onReplayVoice: (text: string) => void;
}

const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ lastResponse, onReplayVoice }) => {
  if (!lastResponse) {
    return (
      <div className="p-8 text-center space-y-4">
        <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">LIVE ANALYSIS | 实时分析</h3>
        <div className="bg-white rounded-2xl p-8 border border-dashed border-slate-300 flex flex-col items-center">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-3">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
             </svg>
          </div>
          <p className="text-slate-400 text-xs font-medium">Continue chatting to trigger expert mentorship.</p>
        </div>
      </div>
    );
  }

  const { responses, dashboard_data } = lastResponse;
  const isEvaluation = dashboard_data.evaluation_active;

  return (
    <div className="p-6 xl:p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <header className="space-y-1">
        <div className="flex items-center space-x-2">
          <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isEvaluation ? 'bg-indigo-500' : 'bg-rose-500'}`} />
          <h3 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-[0.2em]">
            {isEvaluation ? 'EVALUATION REPORT | 评估报告' : 'LIVE MENTORSHIP | 导师实时指导'}
          </h3>
        </div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight">
          {isEvaluation ? 'Mastery Dashboard' : 'Linguistic Breakdown'}
        </h2>
      </header>

      {/* Evaluation Scores Visualization */}
      {isEvaluation && dashboard_data.scores && (
        <section className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Fluency', value: dashboard_data.scores.fluency, color: 'bg-indigo-500' },
              { label: 'Accuracy', value: dashboard_data.scores.accuracy, color: 'bg-emerald-500' },
              { label: 'Vocabulary', value: dashboard_data.scores.vocabulary, color: 'bg-amber-500' },
              { label: 'Engagement', value: dashboard_data.scores.engagement, color: 'bg-rose-500' },
            ].map((score) => (
              <div key={score.label} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{score.label}</span>
                  <span className="text-sm font-black text-slate-800">{score.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${score.color} transition-all duration-1000`} 
                    style={{ width: `${score.value}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          {dashboard_data.level_progress && (
            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-600 uppercase">Progress</span>
              <span className="text-sm font-black text-indigo-700">{dashboard_data.level_progress}</span>
            </div>
          )}
        </section>
      )}

      {/* Gap Noticing Section - Only show in non-evaluation mode */}
      {!isEvaluation && (
        <section className="space-y-4">
          <h3 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-2">Gap Noticing | 发现差距</h3>
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden relative">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-400" />
            <div className="bg-rose-50/30 p-7">
              <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.15em] mb-3 flex items-center">
                <span className="mr-2">✘</span> You Said | 你的表达
              </p>
              <p className="text-[16px] text-slate-600 font-semibold italic leading-relaxed line-through decoration-rose-300/40 decoration-2">
                "{dashboard_data.user_gap || "Detecting patterns..."}"
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Mentor's Insights */}
      <section className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-indigo-100 rounded-2xl text-indigo-600 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-slate-800">
            {isEvaluation ? '评估详情 | Evaluation Details' : '导师提示 | Mentor\'s Tips'}
          </h3>
        </div>

        <div className="bg-slate-50/50 rounded-[2.5rem] border border-slate-100 p-7 space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {isEvaluation ? (
                <>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded-full border border-indigo-200 uppercase">Evaluation</span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full border border-emerald-200 uppercase">Milestone</span>
                </>
              ) : (
                <>
                  <span className="px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold rounded-full border border-amber-200 uppercase">{dashboard_data.error_detected}</span>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold rounded-full border border-indigo-100 uppercase">Expert Strategy</span>
                </>
              )}
            </div>

            <div className="text-[14px] text-slate-700 leading-relaxed whitespace-pre-wrap font-medium prose prose-slate">
              {responses.text_feedback}
            </div>

            {isEvaluation && dashboard_data.frequent_errors && (
               <div className="bg-white rounded-2xl p-5 border border-slate-100 space-y-3">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Errors for Next Session</p>
                 <div className="flex flex-wrap gap-2">
                   {dashboard_data.frequent_errors.map(err => (
                     <span key={err} className="bg-rose-50 text-rose-600 text-xs px-3 py-1 rounded-lg border border-rose-100 font-bold">
                       {err}
                     </span>
                   ))}
                 </div>
               </div>
            )}
          </div>

          {responses.contextual_practice && (
            <div className="pt-6 border-t border-slate-200">
               <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-3">
                 {isEvaluation ? 'Next Step Challenge | 下一步挑战' : 'Micro-Drill | 针对性练习'}
               </p>
               <div className="bg-indigo-600/5 rounded-2xl p-5 border border-indigo-100 relative group cursor-help transition-all hover:bg-white">
                 <p className="text-sm text-indigo-700 font-bold italic">
                   "{responses.contextual_practice}"
                 </p>
               </div>
            </div>
          )}
        </div>
      </section>

      {/* Global Mastery Score */}
      <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Session Mastery</p>
          <p className="text-2xl font-black text-slate-800">{dashboard_data.suggested_score}%</p>
        </div>
        <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden flex-1 mx-6">
           <div 
             className="h-full bg-indigo-600 transition-all duration-1000" 
             style={{ width: `${dashboard_data.suggested_score}%` }}
           />
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
           </svg>
        </div>
      </section>
    </div>
  );
};

export default FeedbackPanel;
