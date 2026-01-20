
import React from 'react';
import { PILLARS, LABS } from '../constants';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10 animate-fade-in">
      <header className="relative py-12 px-8 rounded-3xl bg-slate-900 overflow-hidden">
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">Welcome back, Architect.</h2>
          <p className="text-slate-400 text-lg max-w-xl">
            Ready to continue your journey? You're currently tracking 3 core pillars of IT Management mastery.
          </p>
          <div className="mt-8 flex space-x-4">
            <button className="px-6 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-900/40 hover:bg-blue-500 transition-colors">
              Continue Roadmap
            </button>
            <button className="px-6 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition-colors">
              View All Labs
            </button>
          </div>
        </div>
      </header>

      <section>
        <div className="flex justify-between items-end mb-6">
          <h3 className="text-xl font-bold text-slate-800">Learning Track Stats</h3>
          <span className="text-blue-600 text-sm font-semibold cursor-pointer hover:underline">View full report</span>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map(pillar => (
            <div key={pillar.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-200 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{pillar.icon}</span>
                <span className="text-xs font-bold text-slate-400">{pillar.steps.length} Steps</span>
              </div>
              <h4 className="font-bold text-slate-800 mb-1">{pillar.name}</h4>
              <p className="text-slate-500 text-xs mb-4 line-clamp-1">{pillar.description}</p>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[0%] transition-all duration-500"></div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">0% Completed</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <h3 className="text-xl font-bold text-slate-800 mb-6">Popular Sandboxes</h3>
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {LABS.slice(0, 4).map((lab, i) => (
              <a 
                key={lab.name} 
                href={lab.url} 
                target="_blank" 
                className={`flex items-center justify-between p-4 hover:bg-slate-50 transition-colors ${i !== 3 ? 'border-bottom border-slate-100' : ''}`}
              >
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center mr-3 font-bold text-blue-600">
                    {lab.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">{lab.name}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{lab.area}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-green-600 uppercase">{lab.tier}</p>
                  <p className="text-[10px] text-slate-300">Free Access</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="bg-indigo-50 rounded-3xl p-8 border border-indigo-100 flex flex-col items-center text-center justify-center">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-3xl mb-4">
            🤖
          </div>
          <h3 className="text-xl font-bold text-indigo-900 mb-2">Ask the Architect</h3>
          <p className="text-indigo-700 text-sm mb-6 leading-relaxed">
            Stuck on a PRD? Need advice on Sprint Planning? Our AI Learning Architect is trained on our master curriculum.
          </p>
          <button className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors">
            Start AI Consultation
          </button>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
