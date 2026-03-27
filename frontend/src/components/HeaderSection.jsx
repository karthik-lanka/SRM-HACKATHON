import React from 'react';

const stats = [
  { label: 'Active Shipments', value: '12,485', delta: '+12%', color: 'text-blue-400' },
  { label: 'Delayed Shipments', value: '342', delta: '-5%', color: 'text-yellow-400' },
  { label: 'High-Risk Routes', value: '48', delta: '+3%', color: 'text-red-400' },
  { label: 'On-Time Deliveries', value: '96.8%', delta: '+1.2%', color: 'text-emerald-400' },
  { label: 'AI Alerts', value: '1,204', delta: '+18%', color: 'text-purple-400' },
  { label: 'Cost Saved via Opt', value: '$2.4M', delta: '+8.4%', color: 'text-cyan-400' },
  { label: 'Anomalies Detected', value: '156', delta: '-3.2%', color: 'text-orange-400' },
  { label: 'Predictive Maint.', value: '98.5%', delta: '+2.1%', color: 'text-lime-400' },
  { label: 'Geo Risk Score', value: '3.4/10', delta: '-1.8%', color: 'text-yellow-600' },
  { label: 'Fuel Efficiency', value: '87.3%', delta: '+4.6%', color: 'text-sky-400' },
  { label: 'Compliance Score', value: '99.2%', delta: '+0.3%', color: 'text-indigo-400' }
];

export default function HeaderSection() {
  return (
    <div className="flex flex-col gap-3 shrink-0">
      <div className="glass-panel p-3 flex justify-between items-center bg-slate-900/80">
        <h1 className="text-xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-wider">
          AI Supply Chain Control Tower
        </h1>
        <div className="flex items-center gap-4">
          <input 
            type="text" 
            placeholder="Search shipments, routes, locations..." 
            className="bg-slate-950/80 border border-slate-700/50 rounded-full px-5 py-1.5 w-96 text-sm focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-slate-500"
          />
          <div className="w-8 h-8 rounded-full bg-blue-600/20 flex items-center justify-center border border-blue-500/30 cursor-pointer hover:bg-blue-500/30 transition-colors">
            <span className="text-xs font-bold text-blue-300">ADM</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card flex-1 min-w-[140px] p-3 flex flex-col justify-between border-slate-800/60 bg-slate-900/40 hover:bg-slate-800/60 hover:scale-[1.02] transition-transform cursor-default group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest leading-tight w-2/3">{stat.label}</span>
              <span className={`text-[9px] font-bold ${stat.delta.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'} bg-black/30 px-1.5 py-0.5 rounded`}>
                {stat.delta}
              </span>
            </div>
            <span className={`text-xl font-black tracking-tight ${stat.color} origin-left`}>
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
