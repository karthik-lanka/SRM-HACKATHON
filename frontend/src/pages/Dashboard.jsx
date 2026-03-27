import React, { useState } from 'react';
import HeaderSection from '../components/HeaderSection';
import MapView from '../components/MapView';
import AIRoutePanel from '../components/AIRoutePanel';
import RouteOperations from '../components/RouteOperations';
import AlertsPanel from '../components/AlertsPanel';

export default function Dashboard() {
  const [activeMode, setActiveMode] = useState('ship');
  const [selectedRoute, setSelectedRoute] = useState(null);

  return (
    <div className="flex flex-col h-[100vh] w-full p-4 gap-4 box-border bg-[#0b1220]">
      {/* Top Header & Horizontal KPIs combined */}
      <HeaderSection />

      {/* Main Content Grid Layout - STRICT 3 Column Grid */}
      <div className="grid grid-cols-[300px_1fr_350px] flex-1 gap-4 overflow-hidden">
        
        {/* Left Column: AI Reports & Mode Selection */}
        <div className="flex flex-col overflow-hidden bg-gradient-to-br from-[#0b1220] to-[#0f1b35] backdrop-blur-md border border-gray-800 rounded-2xl shadow-lg">
          <AIRoutePanel activeMode={activeMode} setActiveMode={setActiveMode} selectedRoute={selectedRoute} />
        </div>

        {/* Center: Massive Map */}
        <div className="flex flex-col overflow-hidden relative bg-gradient-to-br from-[#0b1220] to-[#0f1b35] backdrop-blur-md border border-gray-800 rounded-2xl shadow-lg">
          <MapView activeMode={activeMode} selectedRoute={selectedRoute} />
        </div>

        {/* Right Column: Alerts & Route Operations Stacked Vertical */}
        <div className="flex flex-col gap-4 overflow-hidden">
          <div className="h-[280px] shrink-0 bg-gradient-to-br from-[#0b1220] to-[#0f1b35] backdrop-blur-md border border-gray-800 rounded-2xl shadow-lg">
             <AlertsPanel />
          </div>
          <div className="flex-1 overflow-hidden bg-gradient-to-br from-[#0b1220] to-[#0f1b35] backdrop-blur-md border border-gray-800 rounded-2xl shadow-lg">
             <RouteOperations selectedRoute={selectedRoute} setSelectedRoute={setSelectedRoute} activeMode={activeMode} />
          </div>
        </div>
      </div>
    </div>
  );
}
