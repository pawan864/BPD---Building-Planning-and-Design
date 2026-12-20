import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Compass,
  Building2,
  Layers,
  Save,
  Plus,
  Eye,
  CheckCircle2,
  UploadCloud,
  FileSpreadsheet,
} from 'lucide-react';
import api from '../services/api';
import FloorPlanEditor from '../components/floorplan/FloorPlanEditor';
import EngineeringDisclaimer from '../components/common/EngineeringDisclaimer';

export const ArchitecturalPlanningPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');
  const [plans, setPlans] = useState([]);
  const [currentPlanIndex, setCurrentPlanIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load project list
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

  // Load floor plans for selected project
  useEffect(() => {
    if (!selectedProjectId) return;
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/architectural/project/${selectedProjectId}`);
        setPlans(res.plans || []);
        setCurrentPlanIndex(0);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, [selectedProjectId]);

  const activePlan = plans[currentPlanIndex] || null;

  const handlePlanChange = (updatedPlan) => {
    const nextPlans = [...plans];
    nextPlans[currentPlanIndex] = updatedPlan;
    setPlans(nextPlans);
  };

  const handleSavePlan = async () => {
    if (!activePlan) return;
    try {
      const res = await api.post('/architectural/plan', activePlan);
      const nextPlans = [...plans];
      nextPlans[currentPlanIndex] = res.plan;
      setPlans(nextPlans);
    } catch (err) {
      alert(err.message || 'Failed to save floor plan');
    }
  };

  const handleAddNewFloor = async () => {
    const newFloorNumber = plans.length;
    const newPlanData = {
      project: selectedProjectId,
      floorNumber: newFloorNumber,
      floorName: `Floor Level ${newFloorNumber} Layout`,
      ceilingHeight: 3.3,
      rooms: [
        { id: `r-${Date.now()}-1`, name: 'Executive Suite', type: 'Office', x: 2, y: 2, width: 8, length: 6, doors: [{ wall: 'south', offset: 2, width: 1.0 }], windows: [{ wall: 'north', offset: 2, width: 2.0 }], color: '#2563EB' },
        { id: `r-${Date.now()}-2`, name: 'Conference Hub', type: 'Conference', x: 12, y: 2, width: 10, length: 7, doors: [{ wall: 'west', offset: 3, width: 1.2 }], windows: [{ wall: 'north', offset: 3, width: 3.0 }], color: '#102A56' },
      ],
      specifications: {
        wallThickness: 230,
        carpetArea: 840,
        builtUpArea: 1020,
      },
    };

    try {
      const res = await api.post('/architectural/plan', newPlanData);
      setPlans([...plans, res.plan]);
      setCurrentPlanIndex(plans.length);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <Compass className="w-5 h-5 mr-2 text-bpd-blue" />
            Architectural Planning & Floor Layouts
          </h1>
          <p className="text-xs text-slate-500">
            Interactive 2D room layouts, dimensional drafting, elevations & municipal bylaws compliance
          </p>
        </div>

        {/* Project Selector Dropdown */}
        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-bpd-sm">
          <Building2 className="w-4 h-4 text-bpd-blue" />
          <span className="text-xs font-semibold text-slate-500">Project:</span>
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
                {p.name} ({p.projectCode})
              </option>
            ))}
          </select>
        </div>
      </div>

      <EngineeringDisclaimer compact />

      {/* Floor Switcher Tabs */}
      <div className="flex items-center justify-between bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-bpd-sm overflow-x-auto gap-3">
        <div className="flex items-center space-x-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-2 flex items-center">
            <Layers className="w-3.5 h-3.5 mr-1 text-bpd-blue" />
            Floors:
          </span>

          {plans.map((p, idx) => (
            <button
              key={p._id || idx}
              onClick={() => setCurrentPlanIndex(idx)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                currentPlanIndex === idx
                  ? 'bg-bpd-blue text-white shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {p.floorName || `Level ${p.floorNumber}`}
            </button>
          ))}
        </div>

        <button
          onClick={handleAddNewFloor}
          className="flex items-center space-x-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-xs flex-shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Floor</span>
        </button>
      </div>

      {/* Floor Plan Canvas & Editor Component */}
      {loading ? (
        <div className="h-[600px] bg-white rounded-2xl border border-slate-200 animate-pulse flex items-center justify-center">
          <span className="text-xs font-semibold text-slate-400 font-mono">
            LOADING CAD VECTOR GRAPHICS...
          </span>
        </div>
      ) : activePlan ? (
        <FloorPlanEditor
          plan={activePlan}
          onPlanChange={handlePlanChange}
          onSave={handleSavePlan}
        />
      ) : (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-400">
          No architectural floor plan found for this project.
        </div>
      )}
    </div>
  );
};

export default ArchitecturalPlanningPage;
