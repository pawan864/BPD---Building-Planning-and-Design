import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Compass,
  DoorOpen,
  Square,
  Layers,
  Save,
  Check,
  Eye,
  Sliders,
} from 'lucide-react';

export const FloorPlanEditor = ({ plan, onSave, onPlanChange }) => {
  const [selectedRoomId, setSelectedRoomId] = useState(plan?.rooms?.[0]?.id || null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeElevation, setActiveElevation] = useState('north');
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  const rooms = plan?.rooms || [];
  const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

  const updateSelectedRoom = (key, value) => {
    if (!selectedRoomId) return;
    const updatedRooms = rooms.map((r) => {
      if (r.id === selectedRoomId) {
        return { ...r, [key]: value };
      }
      return r;
    });
    onPlanChange({ ...plan, rooms: updatedRooms });
  };

  const handleAddRoom = () => {
    const newId = `room-${Date.now().toString().slice(-4)}`;
    const newRoom = {
      id: newId,
      name: `New Room ${rooms.length + 1}`,
      type: 'Office',
      x: 4 + (rooms.length * 2) % 16,
      y: 4 + (rooms.length * 2) % 12,
      width: 6,
      length: 5,
      doors: [{ wall: 'south', offset: 2, width: 1.0 }],
      windows: [{ wall: 'north', offset: 1.5, width: 2.0 }],
      color: '#3B82F6',
    };
    const updatedRooms = [...rooms, newRoom];
    onPlanChange({ ...plan, rooms: updatedRooms });
    setSelectedRoomId(newId);
  };

  const handleDeleteRoom = (id) => {
    const updatedRooms = rooms.filter((r) => r.id !== id);
    onPlanChange({ ...plan, rooms: updatedRooms });
    if (selectedRoomId === id) {
      setSelectedRoomId(updatedRooms[0]?.id || null);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave();
      setIsSavedNotice(true);
      setTimeout(() => setIsSavedNotice(false), 2500);
    }
  };

  // Calculations
  const totalCarpetArea = rooms.reduce((acc, r) => acc + (r.width || 0) * (r.length || 0), 0);
  const wallFactor = 1.18; // 18% for walls, ducts, and columns
  const estimatedBuiltUpArea = Math.round(totalCarpetArea * wallFactor * 10) / 10;
  const fsiConsumed = Math.round((estimatedBuiltUpArea / 1200) * 100) / 100;

  // Scale: 1 meter = 24 pixels on canvas
  const SCALE = 24;

  return (
    <div className="space-y-4">
      {/* Top action toolbar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-bpd-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold uppercase tracking-wider text-bpd-navy flex items-center">
            <Compass className="w-4 h-4 mr-1 text-bpd-blue" />
            2D CAD Layout & Room Planner
          </span>
          <span className="text-xs text-slate-400 font-mono">
            [Scale 1m = {SCALE}px]
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleAddRoom}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-medium rounded-lg transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Room</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium rounded-lg transition-colors shadow-sm"
          >
            {isSavedNotice ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
            <span>{isSavedNotice ? 'Saved' : 'Save Floor Plan'}</span>
          </button>
        </div>
      </div>

      {/* Main split viewport: Blueprint Canvas + Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Interactive 2D Blueprint Canvas (3 cols) */}
        <div className="lg:col-span-3 bg-slate-900 rounded-xl border border-slate-800 shadow-inner overflow-hidden relative flex flex-col min-h-[520px]">
          {/* Canvas Controls Header */}
          <div className="bg-slate-950/80 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center space-x-4">
              <span className="font-semibold text-blue-400 flex items-center">
                <Layers className="w-3.5 h-3.5 mr-1" />
                {plan?.floorName || 'Ground Floor Plan'}
              </span>
              <span className="text-[11px] text-slate-400">
                Height: <strong className="text-white">{plan?.ceilingHeight || 3.3}m</strong>
              </span>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => setZoomLevel((z) => Math.max(0.6, z - 0.1))}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                title="Zoom Out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] px-1">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel((z) => Math.min(1.8, z + 0.1))}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                title="Zoom In"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setZoomLevel(1)}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white"
                title="Reset View"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* SVG Blueprint Canvas Area */}
          <div className="flex-1 overflow-auto p-8 blueprint-grid-dark relative flex items-center justify-center">
            <svg
              width={900 * zoomLevel}
              height={560 * zoomLevel}
              viewBox="0 0 900 560"
              className="bg-slate-950/60 rounded-lg border border-slate-800/80 shadow-2xl transition-all duration-150"
            >
              {/* Engineering Coordinate Grid Markers */}
              <defs>
                <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="900" height="560" fill="url(#grid)" />

              {/* Outer Building Footprint Boundary */}
              <rect
                x="30"
                y="30"
                width="840"
                height="500"
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="opacity-40"
              />

              {/* Render Room Polygons */}
              {rooms.map((room) => {
                const rx = (room.x || 0) * SCALE + 50;
                const ry = (room.y || 0) * SCALE + 50;
                const rw = (room.width || 6) * SCALE;
                const rl = (room.length || 5) * SCALE;
                const isSelected = room.id === selectedRoomId;
                const area = Math.round((room.width || 6) * (room.length || 5) * 10) / 10;

                return (
                  <g
                    key={room.id}
                    onClick={() => setSelectedRoomId(room.id)}
                    className="cursor-pointer transition-all duration-150"
                  >
                    {/* Room Floor Fill */}
                    <rect
                      x={rx}
                      y={ry}
                      width={rw}
                      height={rl}
                      fill={room.color || '#3B82F6'}
                      fillOpacity={isSelected ? '0.35' : '0.15'}
                      stroke={isSelected ? '#60A5FA' : '#334155'}
                      strokeWidth={isSelected ? '3' : '2'}
                      rx="2"
                    />

                    {/* Room Wall Boundary (Double Line for masonry) */}
                    <rect
                      x={rx + 4}
                      y={ry + 4}
                      width={rw - 8}
                      height={rl - 8}
                      fill="none"
                      stroke={isSelected ? '#93C5FD' : '#475569'}
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />

                    {/* Room Title & Dimension Text */}
                    <text
                      x={rx + rw / 2}
                      y={ry + rl / 2 - 10}
                      textAnchor="middle"
                      fill="#F8FAFC"
                      fontSize="12"
                      fontWeight="bold"
                      className="select-none pointer-events-none drop-shadow-md"
                    >
                      {room.name}
                    </text>

                    <text
                      x={rx + rw / 2}
                      y={ry + rl / 2 + 8}
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="monospace"
                      className="select-none pointer-events-none"
                    >
                      {room.width}m × {room.length}m ({area} m²)
                    </text>

                    <text
                      x={rx + rw / 2}
                      y={ry + rl / 2 + 24}
                      textAnchor="middle"
                      fill={isSelected ? '#60A5FA' : '#64748B'}
                      fontSize="9"
                      fontWeight="600"
                      className="uppercase tracking-wider select-none pointer-events-none"
                    >
                      [{room.type}]
                    </text>

                    {/* Window indicators (Green double lines) */}
                    {(room.windows || []).map((win, idx) => {
                      const winLength = (win.width || 1.8) * SCALE;
                      const winOffset = (win.offset || 1.5) * SCALE;
                      return (
                        <line
                          key={idx}
                          x1={rx + winOffset}
                          y1={ry}
                          x2={rx + winOffset + winLength}
                          y2={ry}
                          stroke="#10B981"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      );
                    })}

                    {/* Door swings (Arc and line) */}
                    {(room.doors || []).map((door, idx) => {
                      const doorWidth = (door.width || 1.0) * SCALE;
                      const doorOffset = (door.offset || 1.0) * SCALE;
                      const dx = rx + doorOffset;
                      const dy = ry + rl;
                      return (
                        <g key={idx}>
                          <line
                            x1={dx}
                            y1={dy}
                            x2={dx + doorWidth}
                            y2={dy}
                            stroke="#F59E0B"
                            strokeWidth="3"
                          />
                          <path
                            d={`M ${dx} ${dy} A ${doorWidth} ${doorWidth} 0 0 1 ${dx + doorWidth} ${dy - doorWidth}`}
                            fill="none"
                            stroke="#F59E0B"
                            strokeWidth="1.5"
                            strokeDasharray="2 2"
                            className="opacity-70"
                          />
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Compass Rose overlay */}
          <div className="absolute bottom-4 right-4 bg-slate-950/80 border border-slate-800 p-2 rounded-lg flex flex-col items-center pointer-events-none text-[10px] text-slate-400 font-mono">
            <span className="font-bold text-blue-400">N</span>
            <div className="w-5 h-5 my-0.5 border-t-2 border-r-2 border-blue-400 rotate-45 transform"></div>
            <span>S</span>
          </div>
        </div>

        {/* Right Inspector & Room Properties (1 col) */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-bpd-sm flex flex-col space-y-4">
          <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-800 flex items-center">
              <Sliders className="w-3.5 h-3.5 mr-1.5 text-bpd-blue" />
              Room Inspector
            </h4>
            {selectedRoom && (
              <button
                onClick={() => handleDeleteRoom(selectedRoom.id)}
                className="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50"
                title="Delete Room"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {selectedRoom ? (
            <div className="space-y-3.5 text-xs flex-1">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Room Label
                </label>
                <input
                  type="text"
                  value={selectedRoom.name || ''}
                  onChange={(e) => updateSelectedRoom('name', e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-bpd-blue"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Space Classification
                </label>
                <select
                  value={selectedRoom.type || 'Office'}
                  onChange={(e) => updateSelectedRoom('type', e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:ring-1 focus:ring-bpd-blue"
                >
                  <option value="Living">Living / Lounge</option>
                  <option value="Bedroom">Bedroom</option>
                  <option value="Office">Office Workspace</option>
                  <option value="Conference">Executive Conference</option>
                  <option value="Lobby">Lobby / Reception</option>
                  <option value="Structural Core">Elevator & Structural Core</option>
                  <option value="Restroom">Restroom & Sanitation</option>
                  <option value="Kitchen">Pantry / Kitchen</option>
                  <option value="Utility">Utility & Electrical Shaft</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Width (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    value={selectedRoom.width || 6}
                    onChange={(e) => updateSelectedRoom('width', parseFloat(e.target.value) || 1)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Length (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="1"
                    value={selectedRoom.length || 5}
                    onChange={(e) => updateSelectedRoom('length', parseFloat(e.target.value) || 1)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Grid Pos X (m)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={selectedRoom.x || 0}
                    onChange={(e) => updateSelectedRoom('x', parseFloat(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Grid Pos Y (m)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={selectedRoom.y || 0}
                    onChange={(e) => updateSelectedRoom('y', parseFloat(e.target.value) || 0)}
                    className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Accent Color
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={selectedRoom.color || '#3B82F6'}
                    onChange={(e) => updateSelectedRoom('color', e.target.value)}
                    className="w-8 h-8 rounded border border-slate-200 cursor-pointer"
                  />
                  <span className="font-mono text-xs text-slate-500 uppercase">{selectedRoom.color || '#3B82F6'}</span>
                </div>
              </div>

              {/* Area summary badge */}
              <div className="bg-blue-50/80 rounded-lg p-2.5 border border-blue-100 mt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-600">Calculated Area:</span>
                  <strong className="text-bpd-blue font-mono font-bold">
                    {Math.round((selectedRoom.width || 6) * (selectedRoom.length || 5) * 10) / 10} m²
                  </strong>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center text-slate-400 text-xs">
              Click any room in the floor plan to inspect dimensions and fenestration.
            </div>
          )}

          {/* Area Summary Calculations Card */}
          <div className="pt-3 border-t border-slate-200 space-y-1.5 text-[11px]">
            <div className="flex justify-between text-slate-500">
              <span>Total Carpet Area:</span>
              <span className="font-mono font-semibold text-slate-800">{totalCarpetArea} m²</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Est. Built-up Area (+18%):</span>
              <span className="font-mono font-semibold text-slate-800">{estimatedBuiltUpArea} m²</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>FAR / FSI Utilized:</span>
              <span className="font-mono font-bold text-emerald-600">{fsiConsumed} / 2.50</span>
            </div>
          </div>
        </div>
      </div>

      {/* Building Elevations & Facade Specs */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-bpd-sm">
        <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
          <h4 className="font-bold text-xs uppercase tracking-wider text-bpd-navy flex items-center">
            <Eye className="w-3.5 h-3.5 mr-1.5 text-bpd-blue" />
            Architectural Elevations & Specifications
          </h4>

          {/* Elevation tab switcher */}
          <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
            {['north', 'south', 'east', 'west'].map((dir) => (
              <button
                key={dir}
                onClick={() => setActiveElevation(dir)}
                className={`px-3 py-1 text-xs font-semibold rounded-md uppercase transition-colors ${
                  activeElevation === dir
                    ? 'bg-bpd-blue text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dir}
              </button>
            ))}
          </div>
        </div>

        {/* Active Elevation Details */}
        {plan?.elevations?.[activeElevation] && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-100">
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Total Height:</span>
              <p className="font-bold text-slate-800 text-sm mt-0.5">
                {plan.elevations[activeElevation].height} Meters
              </p>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Envelope Material:</span>
              <p className="font-medium text-slate-800 mt-0.5">
                {plan.elevations[activeElevation].material}
              </p>
            </div>
            <div>
              <span className="text-[11px] text-slate-400 uppercase font-semibold">Thermal & Acoustic Design:</span>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                {plan.elevations[activeElevation].notes}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FloorPlanEditor;
