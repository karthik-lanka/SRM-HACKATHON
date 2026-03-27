import React, { useMemo, useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import L from 'leaflet';
import { riskService } from '../services/api';

// Create custom pulsing marker icons
const createPulsingMarker = (color) => {
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <circle cx="16" cy="16" r="10" fill="${color}" opacity="0.8"/>
      <circle cx="16" cy="16" r="6" fill="white" opacity="0.9"/>
    </svg>
  `;
  return new L.Icon({
    iconUrl: `data:image/svg+xml;base64,${btoa(svgIcon)}`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

// Simple mock for fleets, kept tiny so it doesn't clutter.
const activeMockFleets = {
  ship: [{ source: [35.6, 139.6], points: [[35.6, 139.6], [40, 180], [45, -150], [34.0, -118.2]] }],
  air: [{ source: [51.5, -0.1], points: [[51.5, -0.1], [55, -40], [40.7, -74.0]] }],
  road: [{ source: [41.8, -87.6], points: [[41.8, -87.6], [39, -104], [34.0, -118.2]] }]
};

export default function MapView({ activeMode, selectedRoute }) {
  const [riskZones, setRiskZones] = useState([]);
  
  useEffect(() => {
    riskService.getCurrentRisks().then(res => setRiskZones(res.risk_zones || []));
  }, []);

  // Memoize all map contents so it doesn't violently re-render the Leaflet DOM unless layout/data shifts
  const renderedMap = useMemo(() => {
    const fleets = activeMockFleets[activeMode] || [];
    
    // Extract route endpoints for markers
    const routeStart = selectedRoute?.old_route?.coordinates?.[0];
    const routeEnd = selectedRoute?.optimized_route?.coordinates?.[selectedRoute?.optimized_route?.coordinates?.length - 1];
    
    return (
      <MapContainer 
        center={[20, 0]} 
        zoom={3} 
        style={{ height: '100%', width: '100%', background: '#020617' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
        />

        {/* Global Risk Zones - Render with proper styling */}
        {riskZones.map((zone) => (
          <Circle
            key={zone.id}
            center={zone.coordinates}
            radius={zone.radius_km * 1000} // meters
            pathOptions={{ 
              color: zone.severity === 'critical' ? '#ef4444' : '#f59e0b',
              fillColor: zone.severity === 'critical' ? '#ef4444' : '#f59e0b',
              fillOpacity: 0.25,
              weight: 2,
              opacity: 0.7,
              dashArray: zone.severity === 'critical' ? '0' : '5, 5'
            }}
          >
            <Popup className="popup-glass text-white font-bold">
              <div className="text-xs font-bold">
                <div className="font-black text-sm">{zone.name}</div>
                <div className="text-[10px] mt-1 opacity-80">{zone.type} - {zone.severity}</div>
                <div className="text-[10px] mt-1 opacity-70">{zone.description}</div>
              </div>
            </Popup>
          </Circle>
        ))}

        {/* Selected Route Layer with Enhanced Visuals */}
        {selectedRoute && selectedRoute.optimized_route && (
            <>
               {/* 1. Old Route: Red, dashed, low opacity */}
               <Polyline 
                 positions={selectedRoute.old_route.coordinates || []} 
                 pathOptions={{
                   color: '#ef4444',
                   weight: 2,
                   dashArray: '6, 8',
                   opacity: 0.4,
                   lineCap: 'round'
                 }}
               />
               
               {/* 2. Optimized Route - Enhanced Glow Effect:
                    A) Thick glow layer (base)
                    B) Medium glow layer (mid)
                    C) Core bright line (main) */}
               
               {/* Thick outer glow */}
               <Polyline 
                 positions={selectedRoute.optimized_route.coordinates || []} 
                 pathOptions={{
                   color: '#22c55e',
                   weight: 14,
                   opacity: 0.15,
                   lineCap: 'round'
                 }}
                 className="glow-line-thick"
               />
               
               {/* Medium glow */}
               <Polyline 
                 positions={selectedRoute.optimized_route.coordinates || []} 
                 pathOptions={{
                   color: '#4ade80',
                   weight: 8,
                   opacity: 0.3,
                   lineCap: 'round'
                 }}
                 className="glow-line-medium"
               />
               
               {/* Animated main line with pulsing effect */}
               <Polyline 
                 positions={selectedRoute.optimized_route.coordinates || []} 
                 pathOptions={{
                   color: '#86efac',
                   weight: 3,
                   opacity: 1,
                   lineCap: 'round',
                   lineJoin: 'round'
                 }}
                 className="animate-dash glow-line-main"
               />
               
               {/* Route Start Marker - Pulsing */}
               {routeStart && (
                 <Marker 
                   position={routeStart}
                   icon={createPulsingMarker('#22c55e')}
                 >
                   <Popup className="popup-glass">
                     <span className="font-bold text-green-300">Route Start</span>
                   </Popup>
                 </Marker>
               )}
               
               {/* Route End Marker - Pulsing */}
               {routeEnd && (
                 <Marker 
                   position={routeEnd}
                   icon={createPulsingMarker('#0ea5e9')}
                 >
                   <Popup className="popup-glass">
                     <span className="font-bold text-blue-300">Route End</span>
                   </Popup>
                 </Marker>
               )}
            </>
        )}

        {/* Render Background Ambient Fleets */}
        {fleets.map((f, i) => (
          <Polyline 
            key={`fleet-${i}`} 
            positions={f.points} 
            pathOptions={{
              color: '#3b82f6',
              weight: 1,
              opacity: 0.3,
              dashArray: '2, 5'
            }}
            className="animate-dash" 
          />
        ))}
      </MapContainer>
    );
  }, [activeMode, selectedRoute, riskZones]);

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden relative border border-slate-700/50 shadow-2xl">
      {/* Vignette Overlay */}
      <div className="map-vignette"></div>

      {/* Title */}
      <div className="absolute top-4 left-4 z-[500] pointer-events-none drop-shadow-lg">
        <h3 className="text-white font-extrabold uppercase tracking-widest text-lg flex items-center gap-2">
          Global Fleet Routing & Risk Heatmap
        </h3>
        <p className="text-blue-400 font-bold text-xs uppercase ml-1 opacity-90 tracking-widest">
          Active Filter: {activeMode.toUpperCase()}
        </p>
      </div>

      {renderedMap}
    </div>
  );
}
