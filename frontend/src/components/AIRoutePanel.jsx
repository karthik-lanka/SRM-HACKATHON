import React, { useState, useEffect } from 'react';
import { aiService } from '../services/api';

export default function AIRoutePanel({ activeMode, setActiveMode, selectedRoute }) {
  const [aiData, setAiData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch true AI Insights dynamically
  useEffect(() => {
    async function getInsights() {
      if (!selectedRoute) return;
      setLoading(true);
      try {
        const res = await aiService.analyzeRoute({
          mode: activeMode,
          route_data: selectedRoute
        });
        setAiData(res);
      } catch (e) {
        console.error("AI Insights fetch failed", e);
      } finally {
        setLoading(false);
      }
    }
    getInsights();
  }, [selectedRoute, activeMode]);

  const modes = [
    { id: 'ship', label: '⚓ Ship Cargo' },
    { id: 'air', label: '✈️ Air Cargo' },
    { id: 'road', label: '🚛 Land Cargo' }
  ];

  return (
    <div className="h-full flex flex-col overflow-hidden w-full">
      <div className="p-5 border-b border-gray-800 shrink-0">
        <h2 className="text-sm font-black flex items-center gap-2 tracking-wider text-slate-300 uppercase">
          <span className="bg-purple-600 border border-purple-500 text-white rounded px-2 py-0.5 font-bold shadow-[0_0_10px_0_rgba(168,85,247,0.5)]">AI</span>
          Intelligence Report
        </h2>
      </div>
      
      {/* Mode Selectors */}
      <div className="flex gap-2 p-4 shrink-0 border-b border-gray-800">
        {modes.map(mode => (
          <button 
            key={mode.id}
            onClick={() => setActiveMode(mode.id)}
            className={`flex-1 text-[11px] font-black uppercase tracking-widest py-2.5 rounded-lg transition-all duration-200 border hover:scale-[1.02] ${
              activeMode === mode.id 
              ? 'bg-blue-600/30 border-blue-400 text-blue-200 shadow-[0_0_15px_0_rgba(59,130,246,0.3)] scale-105' 
              : 'bg-slate-900/50 border-gray-700 text-slate-400 hover:bg-slate-800 hover:border-slate-600'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="p-5 flex flex-col gap-4 overflow-y-auto scrollbar-hide flex-1">
        {!selectedRoute ? (
           <div className="text-slate-500 font-bold text-center mt-10 text-xs italic">
              Select or generate a route to analyze risk topography.
           </div>
        ) : loading ? (
           <div className="text-purple-400 font-bold text-center mt-10 text-xs animate-pulse">
              Crunching Route Data...
           </div>
        ) : aiData ? (
          <>
            {/* Dynamic AI Summary */}
            <div className="glass-card p-4 border-l-4 border-l-purple-500 hover:scale-[1.02] hover:shadow-[0_0_15px_0_rgba(168,85,247,0.2)] transition-all duration-200">
              <h3 className="text-[10px] text-slate-400 font-extrabold mb-3 uppercase tracking-widest flex items-center gap-2">
                 Executive Summary
              </h3>
              <p className="text-xs font-medium text-slate-200 leading-relaxed">{aiData.summary}</p>
            </div>

            {/* Recommendations Loop */}
            <div className="glass-card p-4 border border-blue-500/30 bg-blue-900/10 hover:scale-[1.02] hover:shadow-[0_0_15px_0_rgba(59,130,246,0.2)] transition-all duration-200">
              <h3 className="text-[10px] text-blue-400 font-extrabold mb-3 uppercase tracking-widest">
                Actionable Recommendations
              </h3>
              <ul className="flex flex-col gap-2">
                {aiData.recommendations.map((rec, i) => (
                  <li key={i} className="text-[11px] font-semibold text-slate-300 flex items-start gap-2">
                    <span className="text-blue-500 font-black">•</span> {rec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Reasoning */}
            <div className="mt-2 pl-4 border-l-2 border-slate-700">
               <h4 className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mb-2">Architectural Reasoning</h4>
               <p className="text-[10px] text-slate-400 italic opacity-80 leading-relaxed">{aiData.reasoning}</p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
