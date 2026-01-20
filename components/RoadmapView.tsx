
import React from 'react';
import { Pillar } from '../types';

interface RoadmapViewProps {
  pillar: Pillar;
}

const RoadmapView: React.FC<RoadmapViewProps> = ({ pillar }) => {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 flex items-center">
          <span className="mr-3">{pillar.icon}</span> {pillar.name}
        </h2>
        <p className="text-slate-600 mt-2 max-w-2xl">{pillar.description}</p>
        
        <div className="mt-4 flex flex-wrap gap-2">
          {pillar.outcomes.map(outcome => (
            <span key={outcome} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full border border-blue-200">
              Role: {outcome}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-8 relative">
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-200 hidden md:block"></div>
        
        {pillar.steps.map((step, idx) => (
          <div key={step.id} className="relative md:pl-16">
            <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-white border-4 border-blue-500 flex items-center justify-center font-bold text-blue-600 z-10 hidden md:flex shadow-sm">
              {idx + 1}
            </div>
            
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center space-x-3">
                    <h3 className="text-xl font-bold text-slate-800">{step.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                      step.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                      step.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {step.difficulty}
                    </span>
                  </div>
                  <p className="text-slate-600 mt-1">{step.description}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center">
                    📖 Learning Resources
                  </h4>
                  <ul className="space-y-2">
                    {step.resources.map((res, rIdx) => (
                      <li key={rIdx} className="group">
                        <a 
                          href={res.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center p-3 rounded-lg border border-slate-100 bg-slate-50 hover:bg-white hover:border-blue-300 transition-all group"
                        >
                          <div className="w-8 h-8 rounded bg-white flex items-center justify-center mr-3 shadow-sm text-lg">
                            {res.type === 'Course' ? '🎓' : res.type === 'Recording' ? '🎥' : res.type === 'Live' ? '🔴' : '📄'}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-700 group-hover:text-blue-600">{res.title}</p>
                            <p className="text-[10px] text-slate-400 font-medium">via {res.source}</p>
                          </div>
                          <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">↗️</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-50 rounded-lg p-5 border border-slate-100">
                  <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center">
                    🎯 Practical Assignment
                  </h4>
                  <p className="text-sm text-slate-700 leading-relaxed italic">
                    "{step.assignment}"
                  </p>
                  <div className="mt-4">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase mb-2">Key Skills Unlocked:</h5>
                    <div className="flex flex-wrap gap-2">
                      {step.skills.map(skill => (
                        <span key={skill} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-600">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapView;
