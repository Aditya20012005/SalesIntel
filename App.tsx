import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { DetailView } from './components/DetailView';
import { SalesCoach } from './components/SalesCoach';
import { MagicEntry } from './components/MagicEntry';
import { LandingPage } from './components/LandingPage';
import { Opportunity, ViewState, UserProfile } from './types';
import { MOCK_OPPORTUNITIES } from './constants';

const App: React.FC = () => {
  // Application State
  const [user, setUser] = useState<UserProfile | null>(null);
  const [viewState, setViewState] = useState<ViewState>('AUTH');
  const [opportunities, setOpportunities] = useState<Opportunity[]>(MOCK_OPPORTUNITIES);
  const [selectedOpportunity, setSelectedOpportunity] = useState<Opportunity | null>(null);

  // Simple Auth Handlers
  const handleLogin = () => {
    setUser({ name: "Alex Chen", role: "Sales Director", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" });
    setViewState('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    setViewState('AUTH');
    setSelectedOpportunity(null);
  };

  // Logic Handlers
  const handleSelectOpportunity = (opp: Opportunity) => {
    setSelectedOpportunity(opp);
    setViewState('DETAIL');
  };

  const handleAddOpportunity = (opp: Opportunity) => {
    setOpportunities(prev => [opp, ...prev]);
    setViewState('DASHBOARD');
  };

  // Views
  if (!user) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-gray-900 font-sans flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#1a202c] text-white flex flex-col fixed h-full z-20 shadow-xl">
        <div className="p-6 flex items-center space-x-3 border-b border-gray-700 bg-[#151a23]">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center font-bold shadow-lg">S</div>
          <span className="text-lg font-bold tracking-tight">SalesIntel</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2">
          <SidebarItem icon="📊" label="Dashboard" active={viewState === 'DASHBOARD'} onClick={() => setViewState('DASHBOARD')} />
          <SidebarItem icon="✨" label="Magic Entry" active={viewState === 'ADD_OPP'} onClick={() => setViewState('ADD_OPP')} />
          <SidebarItem icon="🤖" label="AI Coach" active={viewState === 'COACH'} onClick={() => setViewState('COACH')} />
          <div className="pt-6 pb-2 px-2 text-xs uppercase text-gray-500 font-bold tracking-wider">Your Deals</div>
          <div className="max-h-48 overflow-y-auto custom-scrollbar space-y-1 pr-1">
            {opportunities.slice(0, 5).map(opp => (
              <button key={opp.opportunity_id} onClick={() => handleSelectOpportunity(opp)} className="w-full text-left px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-gray-800 rounded truncate transition-colors">
                {opp.account_name}
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-gray-700 bg-[#151a23]">
          <div className="flex items-center space-x-3 mb-4">
            <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full bg-gray-600 border-2 border-gray-500" />
            <div className="overflow-hidden">
              <div className="text-sm font-bold truncate">{user.name}</div>
              <div className="text-xs text-gray-400 truncate">{user.role}</div>
            </div>
          </div>
          <button 
             onClick={handleLogout}
             className="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm transition-colors border border-gray-700"
          >
             <span>🏠</span>
             <span>Home / Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-6 overflow-y-auto h-screen">
        {viewState === 'DASHBOARD' && (
           <Dashboard onSelect={handleSelectOpportunity} />
        )}
        {viewState === 'DETAIL' && selectedOpportunity && (
           <DetailView opportunity={selectedOpportunity} onBack={() => setViewState('DASHBOARD')} />
        )}
        {viewState === 'COACH' && (
           <SalesCoach />
        )}
        {viewState === 'ADD_OPP' && (
           <MagicEntry 
             onOpportunityCreated={handleAddOpportunity} 
             onCancel={() => setViewState('DASHBOARD')} 
           />
        )}
      </main>
    </div>
  );
};

const SidebarItem: React.FC<{icon: string, label: string, active: boolean, onClick: () => void}> = ({icon, label, active, onClick}) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${active ? 'bg-teal-600 text-white shadow-lg translate-x-1' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="font-medium">{label}</span>
  </button>
);

export default App;