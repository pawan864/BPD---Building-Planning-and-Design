import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Boxes,
  Building2,
  Layers,
  RotateCw,
  Sun,
  Eye,
  Sliders,
  Sparkles,
} from 'lucide-react';
import api from '../services/api';
import Building3DViewer from '../components/studio3d/Building3DViewer';
import EngineeringDisclaimer from '../components/common/EngineeringDisclaimer';

export const DesignStudioPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get('/projects');
        const list = res.projects || [];
        setProjects(list);
        if (!selectedProjectId && list.length > 0) {
          setSelectedProjectId(list[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, []);

  const activeProject = projects.find((p) => p._id === selectedProjectId) || projects[0];

  return (
    <div className="space-y-6">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <Boxes className="w-5 h-5 mr-2 text-bpd-blue" />
            2D / 3D BIM Architectural Design Studio
          </h1>
          <p className="text-xs text-slate-500">
            Real-time Three.js spatial modeling, floor isolation, structural frame rendering & facade inspection
          </p>
        </div>

        {/* Project Selector Dropdown */}
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-bpd-sm">
          <Building2 className="w-4 h-4 text-bpd-blue" />
          <span className="text-xs font-semibold text-slate-500">Active Model:</span>
          <select
            value={selectedProjectId}
            onChange={(e) => {
              setSelectedProjectId(e.target.value);
              setSearchParams({ project: e.target.value });
            }}
            className="text-xs font-bold text-slate-800 bg-transparent focus:outline-none cursor-pointer"
          >
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <EngineeringDisclaimer compact />

      {/* Main 3D Studio Canvas */}
      <Building3DViewer projectName={activeProject?.name || 'Commercial High-Rise Hub'} />

      {/* BIM Model Specifications Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-bpd-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Structural Typology</span>
          <p className="font-bold text-slate-800 mt-0.5">SMRF Ductile Concrete Core</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Modeling Levels</span>
          <p className="font-bold text-slate-800 font-mono mt-0.5">
            {activeProject?.floors || 4} Floors + Solar Roof
          </p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Thermal Envelope</span>
          <p className="font-bold text-slate-800 mt-0.5">DGU Low-E Curtain Glazing</p>
        </div>
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Engineered Height</span>
          <p className="font-bold text-slate-800 font-mono mt-0.5">
            {((activeProject?.floors || 4) * 3.6).toFixed(1)} Meters
          </p>
        </div>
      </div>
    </div>
  );
};

export default DesignStudioPage;
