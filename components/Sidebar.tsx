import React from 'react';

interface SidebarProps {
  activePillar: string;
  setActivePillar: (id: string) => void;
  pillars: any[];
}

const Sidebar: React.FC<SidebarProps> = ({ activePillar, setActivePillar, pillars }) => {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col border-r border-slate-800">
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Skyline Architect
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase font-semibold">Self-Learning Hub</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <button
          onClick={() => setActivePillar('dashboard')}
          className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            activePillar === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          🏠 <span className="ml-3">Dashboard</span>
        </button>

        <div className="pt-4 pb-2">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Learning Pillars</p>
        </div>

        {pillars.map((pillar) => (
          <button
            key={pillar.id}
            onClick={() => setActivePillar(pillar.id)}
            className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
              activePillar === pillar.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <span className="text-lg">{pillar.icon}</span>
            <span className="ml-3">{pillar.name}</span>
          </button>
        ))}

        <div className="pt-4 pb-2">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tool Proficiency</p>
        </div>

        <button
          onClick={() => setActivePillar('labs')}
          className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            activePillar === 'labs' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          🛠️ <span className="ml-3">Interactive Labs</span>
        </button>

        <div className="pt-4 pb-2">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">Resources</p>
        </div>
        
        <button
          onClick={() => setActivePillar('architect')}
          className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
            activePillar === 'architect' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
          }`}
        >
          🤖 <span className="ml-3">AI PM Architect</span>
        </button>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-3 flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center font-bold text-xs">SL</div>
          <div>
            <p className="text-xs font-semibold">Self Learner</p>
            <p className="text-[10px] text-slate-400">Level: Beginner</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;