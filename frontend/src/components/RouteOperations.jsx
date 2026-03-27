import React, { useState, useEffect } from 'react';
import { routeService } from '../services/api';

export default function RouteOperations({ selectedRoute, setSelectedRoute }) {
  const [activeTab, setActiveTab] = useState('new');
  const [history, setHistory] = useState([]);

  // Load history when tab opens
  useEffect(() => {
    if (activeTab === 'existing') {
      routeService.getHistory()
        .then(res => setHistory(res))
        .catch(e => console.error("History fetch fail", e));
    }
  }, [activeTab]);

  return (
    <div className="flex flex-col h-full glass-panel w-full overflow-hidden shrink-0 pb-12">
      <div className="flex border-b border-slate-700/50 shrink-0">
        <button 
          onClick={() => setActiveTab('new')}
          className={`flex-1 py-3 px-4 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${activeTab === 'new' ? 'border-b-2 border-emerald-400 text-emerald-300 bg-emerald-500/10' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-300'}`}
        >
          New Route
        </button>
        <button 
          onClick={() => setActiveTab('existing')}
          className={`flex-1 py-3 px-4 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ${activeTab === 'existing' ? 'border-b-2 border-blue-400 text-blue-300 bg-blue-500/10' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-300'}`}
        >
          Live DB Tracking
        </button>
      </div>

      <div className="p-5 flex-1 overflow-y-auto">
        {activeTab === 'new' ? (
          <form className="flex flex-col gap-5">
            <div className="flex gap-3">
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Source Port</label>
                <input type="text" className="bg-slate-950 border border-slate-700 p-3 rounded w-full text-sm outline-none focus:border-emerald-500 focus:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all placeholder:text-slate-600" defaultValue="Tokyo, JP" />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dest Port</label>
                <input type="text" className="bg-slate-950 border border-slate-700 p-3 rounded w-full text-sm outline-none focus:border-blue-500 focus:shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-all placeholder:text-slate-600" defaultValue="Los Angeles, US" />
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-[2] flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cargo Weight (Tons)</label>
                <input type="number" className="bg-slate-950 border border-slate-700 p-3 rounded text-sm w-full outline-none focus:border-blue-500 focus:shadow-[0_0_12px_rgba(59,130,246,0.3)] transition-all" defaultValue={4500} />
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mode</label>
                <select className="bg-slate-950 border border-slate-700 p-3 rounded text-sm w-full outline-none focus:border-emerald-500 focus:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all cursor-pointer" id="route-mode">
                  <option value="ship">Ship</option>
                  <option value="air">Air</option>
                  <option value="road">Road</option>
                </select>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cargo Category</label>
              <select className="bg-slate-950 border border-slate-700 p-3 rounded text-sm w-full outline-none focus:border-emerald-500 focus:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all cursor-pointer">
                <option value="perishable">Perishable Goods</option>
                <option value="heavy">Heavy Machinery</option>
                <option value="hazardous">Hazardous Materials</option>
                <option value="electronics">Electronics (High Value)</option>
              </select>
            </div>

            <button 
              type="button" 
              onClick={async () => {
                const mode = document.getElementById('route-mode').value;
                const res = await routeService.calculateRoute({
                  source: [139.6917, 35.6895], // Tokyo
                  destination: [-118.2437, 34.0522], // LA
                  mode: mode
                });
                setSelectedRoute(res);
                setActiveTab('existing');
              }}
              className="mt-4 w-full bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-black uppercase text-xs py-3 rounded shadow-[0_0_15px_0_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_0_rgba(16,185,129,0.5)] transition-all active:scale-[0.98] hover:scale-[1.02]"
            >
              C_GENERATE OPTIMAL ROUTE
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-3">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Active Database Computations</h3>
            {history.length > 0 ? history.map(h => (
               <div 
                 key={h.id} 
                 onClick={() => setSelectedRoute(h)}
                 className={`p-4 rounded border cursor-pointer transition-all duration-200 hover:scale-[1.02] ${selectedRoute?.id === h.id ? 'bg-blue-600/20 border-blue-400 shadow-[0_0_10px_0_rgba(59,130,246,0.2)] text-blue-100' : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:bg-slate-950/80'}`}
               >
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black uppercase font-mono tracking-wider">REQ-{h.id}</span>
                    <span className="text-[9px] bg-indigo-500/20 text-indigo-300 uppercase px-2 py-0.5 rounded font-bold border border-indigo-500/30">{h.mode} Cargo</span>
                 </div>
                 <div className="text-sm font-semibold truncate break-words">
                   {h.source} ➔ {h.destination}
                 </div>
                 <div className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-80">
                   <span className="text-emerald-400">ETA: {h.eta}</span>
                   <span className="text-blue-400">{h.distance.toFixed(1)} km</span>
                 </div>
               </div>
            )) : <span className="text-xs italic text-slate-500">No active routes stored. Calculate one.</span>}
          </div>
        )}
      </div>
    </div>
  );
}
