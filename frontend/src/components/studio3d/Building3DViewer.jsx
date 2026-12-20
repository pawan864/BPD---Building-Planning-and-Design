import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, GizmoHelper, GizmoViewport } from '@react-three/drei';
import {
  Camera,
  Layers,
  RotateCw,
  Sun,
  Eye,
  Maximize2,
  Box,
  Compass,
  Download,
  Info,
} from 'lucide-react';
import BuildingModel from './BuildingModel';

export const Building3DViewer = ({ projectName = 'EcoNexus Commercial Tower' }) => {
  const [selectedFloor, setSelectedFloor] = useState('all');
  const [showStructure, setShowStructure] = useState(true);
  const [showFacade, setShowFacade] = useState(true);
  const [showRoof, setShowRoof] = useState(true);
  const [cameraPreset, setCameraPreset] = useState('isometric');
  const [is2DMode, setIs2DMode] = useState(false);
  const [isSnapshotting, setIsSnapshotting] = useState(false);
  const canvasRef = useRef(null);
  const controlsRef = useRef(null);

  const setViewAngle = (angle) => {
    setCameraPreset(angle);
    if (!controlsRef.current) return;

    if (angle === 'isometric') {
      controlsRef.current.object.position.set(16, 14, 16);
      controlsRef.current.target.set(0, 4, 0);
    } else if (angle === 'top') {
      controlsRef.current.object.position.set(0, 26, 0.1);
      controlsRef.current.target.set(0, 0, 0);
    } else if (angle === 'front') {
      controlsRef.current.object.position.set(0, 5, 20);
      controlsRef.current.target.set(0, 5, 0);
    } else if (angle === 'side') {
      controlsRef.current.object.position.set(22, 5, 0);
      controlsRef.current.target.set(0, 5, 0);
    }
    controlsRef.current.update();
  };

  const handleCaptureSnapshot = () => {
    setIsSnapshotting(true);
    setTimeout(() => {
      try {
        const canvas = canvasRef.current?.querySelector('canvas');
        if (canvas) {
          const dataUrl = canvas.toDataURL('image/png');
          const link = document.createElement('a');
          link.download = `${projectName.replace(/\s+/g, '_')}_3D_Snapshot.png`;
          link.href = dataUrl;
          link.click();
        }
      } catch (err) {
        console.error('Snapshot failed:', err);
      } finally {
        setIsSnapshotting(false);
      }
    }, 100);
  };

  return (
    <div className="bg-slate-950 rounded-xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col h-[460px] sm:h-[580px] lg:h-[700px] relative">
      {/* Top Studio Control Bar */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-3 text-xs z-10 backdrop-blur-md">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="flex items-center space-x-1.5 bg-slate-800 text-blue-400 px-2.5 py-1 rounded-md font-semibold">
            <Box className="w-4 h-4" />
            <span className="truncate">3D BIM Studio</span>
          </div>

          <span className="text-slate-400 hidden sm:inline">|</span>
          <span className="text-slate-200 font-medium hidden sm:inline">{projectName}</span>
        </div>

        {/* Camera Angle Presets */}
        <div className="flex items-center space-x-1 bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto max-w-full">
          <button
            onClick={() => setViewAngle('isometric')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              cameraPreset === 'isometric' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Isometric
          </button>
          <button
            onClick={() => setViewAngle('front')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              cameraPreset === 'front' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Front Elevation
          </button>
          <button
            onClick={() => setViewAngle('side')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              cameraPreset === 'side' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Side Elevation
          </button>
          <button
            onClick={() => setViewAngle('top')}
            className={`px-2.5 py-1 rounded font-medium transition-colors ${
              cameraPreset === 'top' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Top / Plan
          </button>
        </div>

        {/* Actions: Snapshot & 2D/3D Mode */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setIs2DMode(!is2DMode);
              if (!is2DMode) setViewAngle('top');
              else setViewAngle('isometric');
            }}
            className={`px-2.5 py-1 rounded font-semibold border transition-colors ${
              is2DMode
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            {is2DMode ? '2D Orthographic' : '3D Perspective'}
          </button>

          <button
            onClick={handleCaptureSnapshot}
            className="flex items-center space-x-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded font-medium border border-slate-700 transition-colors"
            title="Download PNG Snapshot"
          >
            <Download className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden md:inline">{isSnapshotting ? 'Rendering...' : 'Snapshot'}</span>
          </button>
        </div>
      </div>

      {/* Main 3D Canvas Viewport */}
      <div ref={canvasRef} className="flex-1 w-full h-full relative cursor-grab active:cursor-grabbing">
        <Canvas
          camera={{ position: [16, 14, 16], fov: 42 }}
          gl={{ preserveDrawingBuffer: true, antialias: true }}
          shadows
        >
          <color attach="background" args={['#090D16']} />
          <ambientLight intensity={0.8} />
          <directionalLight
            position={[18, 28, 14]}
            intensity={1.8}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={60}
            shadow-camera-left={-15}
            shadow-camera-right={15}
            shadow-camera-top={15}
            shadow-camera-bottom={-15}
          />
          <directionalLight position={[-14, 10, -14]} intensity={0.4} color="#60A5FA" />

          {/* Civil Engineering Ground Grid */}
          <Grid
            position={[0, -0.5, 0]}
            args={[30, 30]}
            cellSize={1}
            cellThickness={0.8}
            cellColor="#1E293B"
            sectionSize={5}
            sectionThickness={1.5}
            sectionColor="#3B82F6"
            fadeDistance={35}
            fadeStrength={1.2}
          />

          <Suspense fallback={null}>
            <BuildingModel
              selectedFloor={selectedFloor}
              showStructure={showStructure}
              showFacade={showFacade}
              showRoof={showRoof}
            />
          </Suspense>

          <OrbitControls
            ref={controlsRef}
            enableDamping
            dampingFactor={0.06}
            minDistance={4}
            maxDistance={45}
            maxPolarAngle={Math.PI / 2 + 0.05} // don't go below ground
          />

          {/* Orientation Gizmo */}
          <GizmoHelper alignment="bottom-right" margin={[70, 70]}>
            <GizmoViewport axisColors={['#EF4444', '#10B981', '#3B82F6']} labelColor="#FFFFFF" />
          </GizmoHelper>
        </Canvas>

        {/* Floating Left Layer & Floor Isolation Panel */}
        <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-slate-900/90 border border-slate-800 p-2.5 sm:p-3 rounded-xl shadow-xl text-xs space-y-2.5 sm:space-y-3 z-10 backdrop-blur-md w-44 sm:w-52 hidden sm:block">
          {/* Floor Isolator */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5 flex items-center">
              <Layers className="w-3 h-3 mr-1 text-bpd-blue" />
              Floor Isolation
            </span>
            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-bpd-blue cursor-pointer"
            >
              <option value="all">View All Floors (G+3)</option>
              <option value="0">Ground Floor Level (L0)</option>
              <option value="1">First Floor Level (L1)</option>
              <option value="2">Second Floor Level (L2)</option>
              <option value="3">Third Floor Level (L3)</option>
              <option value="roof">Rooftop Solar Terrace</option>
            </select>
          </div>

          {/* Model Layer Toggles */}
          <div className="pt-2 border-t border-slate-800 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              BIM Model Layers
            </span>

            <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer select-none">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                <span>Structural Frame</span>
              </span>
              <input
                type="checkbox"
                checked={showStructure}
                onChange={(e) => setShowStructure(e.target.checked)}
                className="rounded border-slate-700 text-bpd-blue focus:ring-0"
              />
            </label>

            <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer select-none">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400"></span>
                <span>Curtain Glazing</span>
              </span>
              <input
                type="checkbox"
                checked={showFacade}
                onChange={(e) => setShowFacade(e.target.checked)}
                className="rounded border-slate-700 text-bpd-blue focus:ring-0"
              />
            </label>

            <label className="flex items-center justify-between text-slate-300 hover:text-white cursor-pointer select-none">
              <span className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span>Roof Solar Canopy</span>
              </span>
              <input
                type="checkbox"
                checked={showRoof}
                onChange={(e) => setShowRoof(e.target.checked)}
                className="rounded border-slate-700 text-bpd-blue focus:ring-0"
              />
            </label>
          </div>
        </div>

        {/* Floating Instruction overlay */}
        <div className="absolute bottom-4 left-4 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg text-[10px] text-slate-400 flex items-center space-x-2 pointer-events-none backdrop-blur-xs">
          <Info className="w-3.5 h-3.5 text-blue-400" />
          <span>Left-click + Drag: Rotate | Right-click + Drag: Pan | Scroll: Zoom</span>
        </div>
      </div>
    </div>
  );
};

export default Building3DViewer;
