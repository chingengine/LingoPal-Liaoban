
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  personaPanel: React.ReactNode;
  analysisPanel: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children, personaPanel, analysisPanel }) => {
  const [mobileView, setMobileView] = useState<'chat' | 'analysis'>('chat');

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F1F5F9]">
      {/* Left Sidebar - Persona (Desktop Only) */}
      <aside className="hidden xl:flex flex-col w-[20%] border-r border-slate-200 bg-white shadow-sm overflow-y-auto items-center justify-center p-8">
        {personaPanel}
      </aside>

      {/* Main Chat Area - Responsive */}
      <main className="flex-1 flex flex-col relative h-full bg-white xl:bg-transparent">
        {/* Mobile Header */}
        <header className="xl:hidden flex items-center justify-between p-4 bg-white border-b border-slate-200">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">LP</div>
            <span className="font-bold text-slate-800">LingoPal | 聊伴</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setMobileView(mobileView === 'chat' ? 'analysis' : 'chat')}
              className={`p-2 rounded-lg transition-colors ${mobileView === 'analysis' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className={`flex-1 flex flex-col ${mobileView === 'analysis' ? 'hidden' : 'flex'}`}>
            {children}
          </div>
          <div className={`xl:hidden w-full overflow-y-auto bg-[#F8FAFC] ${mobileView === 'analysis' ? 'block' : 'hidden'}`}>
            {analysisPanel}
          </div>
        </div>
      </main>

      {/* Right Sidebar - Live Analysis (Desktop Only) */}
      <aside className="hidden lg:flex flex-col w-[25%] xl:w-[22%] border-l border-slate-200 bg-[#F8FAFC] overflow-y-auto">
        {analysisPanel}
      </aside>
    </div>
  );
};

export default Layout;
