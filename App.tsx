
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RoadmapView from './components/RoadmapView';
import ArchitectChat from './components/ArchitectChat';
import { PILLARS, LABS } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // Labs Filtering State
  const [selectedArea, setSelectedArea] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'name' | 'area' | 'tier'>('name');

  const uniqueAreas = useMemo(() => ['All', ...new Set(LABS.map(l => l.area))], []);
  const uniqueTiers = useMemo(() => ['All', ...new Set(LABS.map(l => l.tier))], []);

  const filteredLabs = useMemo(() => {
    return LABS
      .filter(lab => (selectedArea === 'All' || lab.area === selectedArea))
      .filter(lab => (selectedTier === 'All' || lab.tier === selectedTier))
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'area') return a.area.localeCompare(b.area);
        if (sortBy === 'tier') return a.tier.localeCompare(b.tier);
        return 0;
      });
  }, [selectedArea, selectedTier, sortBy]);

  const renderContent = () => {
    if (activeTab === 'dashboard') {
      return <Dashboard />;
    }
    
    if (activeTab === 'labs') {
      return (
        <div className="animate-fade-in">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Interactive Labs & Sandboxes</h2>
            <p className="text-slate-600 mt-2">Free, hands-on environments to practice your tool skills.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by Area</label>
                <select 
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  {uniqueAreas.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Filter by Tier</label>
                <select 
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                >
                  {uniqueTiers.map(tier => (
                    <option key={tier} value={tier}>{tier}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Sort By</label>
                <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-200">
                  <button 
                    onClick={() => setSortBy('name')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${sortBy === 'name' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Name
                  </button>
                  <button 
                    onClick={() => setSortBy('area')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${sortBy === 'area' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Area
                  </button>
                  <button 
                    onClick={() => setSortBy('tier')}
                    className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${sortBy === 'tier' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Tier
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLabs.length > 0 ? (
              filteredLabs.map(lab => (
                <div key={lab.name} className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl shadow-inner">
                      {lab.name[0]}
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase">
                      {lab.tier}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">{lab.name}</h3>
                  <p className="text-slate-400 text-xs font-semibold mb-2 uppercase tracking-tight">{lab.area}</p>
                  <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3">
                    {lab.description}
                  </p>
                  <a 
                    href={lab.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-900 hover:text-white transition-colors mt-auto"
                  >
                    Access Sandbox ↗
                  </a>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
                <p className="text-slate-400">No labs matching these criteria were found.</p>
                <button 
                  onClick={() => { setSelectedArea('All'); setSelectedTier('All'); }}
                  className="mt-4 text-blue-600 font-semibold text-sm hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </div>
      );
    }

    if (activeTab === 'architect') {
      return <ArchitectChat />;
    }

    const pillar = PILLARS.find(p => p.id === activeTab);
    if (pillar) {
      return <RoadmapView pillar={pillar} />;
    }

    return <div className="text-center py-20 text-slate-400">Section under construction...</div>;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activePillar={activeTab} setActivePillar={setActiveTab} pillars={PILLARS} />
      
      <main className="flex-1 ml-64 p-10 overflow-x-hidden">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
        
        <footer className="mt-20 border-t border-slate-200 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <p>© 2024 Tech Skyline IT Solutions. All learning resources are provided free of charge.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="https://productschool.com/resources" target="_blank" className="hover:text-blue-500">Live Community</a>
            <a href="https://www.scrum.org/resources" target="_blank" className="hover:text-blue-500">Scrum.org</a>
            <a href="https://www.atlassian.com/agile" target="_blank" className="hover:text-blue-500">Atlassian Coach</a>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
