import React, { useState, useEffect } from 'react';
import { riskService } from '../services/api';

export default function AlertsPanel() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRisks() {
      try {
        const data = await riskService.getCurrentRisks();
        setAlerts(data.risk_zones || []);
      } catch (e) {
        console.error("Failed to load alerts");
      } finally {
        setLoading(false);
      }
    }
    fetchRisks();
  }, []);

  const getColors = (severity) => {
    switch(severity) {
      case 'critical': return 'border-red-500 bg-red-500/10 text-red-300 shadow-[0_0_10px_0_rgba(239,68,68,0.2)] hover:shadow-[0_0_15px_0_rgba(239,68,68,0.3)]';
      case 'warning': return 'border-yellow-500 bg-yellow-500/10 text-yellow-300 shadow-[0_0_10px_0_rgba(234,179,8,0.2)] hover:shadow-[0_0_15px_0_rgba(234,179,8,0.3)]';
      default: return 'border-blue-500 bg-blue-500/10 text-blue-300 shadow-[0_0_10px_0_rgba(59,130,246,0.2)]';
    }
  };

  return (
    <div className="h-full flex flex-col p-5 w-full overflow-hidden">
      <div className="flex justify-between items-center mb-5 shrink-0">
        <h2 className="text-lg font-black tracking-widest text-slate-200">Live Risk Alerts</h2>
        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse-ring shadow-[0_0_8px_0_rgba(239,68,68,1)]"></div>
      </div>
      
      <div className="flex flex-col gap-3 overflow-y-auto pr-2 pb-4 scrollbar-hide flex-1">
        {loading ? (
           <span className="text-slate-400 font-bold ml-1 text-xs">Connecting to Risk Network...</span>
        ) : alerts.length === 0 ? (
           <span className="text-slate-500 font-bold ml-1 text-xs italic">No active threats detected.</span>
        ) : alerts.map(alert => (
          <div key={alert.id} className={`flex flex-col p-4 rounded hover:scale-[1.02] transform transition-all duration-200 cursor-default border ${getColors(alert.severity)}`}>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-black uppercase tracking-widest">{alert.type} WARNING</span>
              <span className="text-[10px] font-mono opacity-60">Just now</span>
            </div>
            <span className="text-[10px] uppercase font-bold text-white mb-2 tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span> {alert.name}
            </span>
            <span className="text-xs leading-tight opacity-90 break-words">{alert.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
