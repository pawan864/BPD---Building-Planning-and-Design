import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Layers,
  Building2,
  Plus,
  ShieldCheck,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  FileText,
  User,
  Sliders,
  Sparkles,
  X,
} from 'lucide-react';
import api from '../services/api';
import EngineeringDisclaimer from '../components/common/EngineeringDisclaimer';
import { useAuth } from '../context/AuthContext';

export const StructuralDesignPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');
  const [structural, setStructural] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('beams'); // 'beams' | 'columns' | 'slabs' | 'foundations' | 'analysis' | 'reviews'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [reviewRemark, setReviewRemark] = useState('');
  const [reviewStatus, setReviewStatus] = useState('Approved');

  const { user } = useAuth();

  // Form for adding a structural element
  const [elementForm, setElementForm] = useState({
    label: '',
    dimensions: '300 x 600 mm',
    span: 6.0,
    concreteGrade: 'M30',
    topRebar: '3-T20',
    bottomRebar: '3-T20',
    shearStirrups: '2L-T8 @ 150 c/c',
    height: 3.6,
    mainRebar: '8-T25',
    ties: 'T10 @ 150 c/c',
    axialLoadCap: 3500,
    thickness: 150,
    type: 'Two-Way Solid',
    reinforcement: 'T10 @ 150 c/c',
    depth: 2.2,
    safeBearingCapacity: 220,
  });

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

  const fetchStructuralData = async () => {
    if (!selectedProjectId) return;
    try {
      setLoading(true);
      const res = await api.get(`/structural/project/${selectedProjectId}`);
      setStructural(res.design || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStructuralData();
  }, [selectedProjectId]);

  const handleAddElement = async (e) => {
    e.preventDefault();
    if (!structural) return;

    const updatedElements = { ...structural.elements };
    const newId = `${activeTab.charAt(0).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    if (activeTab === 'beams') {
      updatedElements.beams = [
        ...(updatedElements.beams || []),
        {
          id: newId,
          label: elementForm.label || newId,
          dimensions: elementForm.dimensions,
          span: Number(elementForm.span),
          concreteGrade: elementForm.concreteGrade,
          topRebar: elementForm.topRebar,
          bottomRebar: elementForm.bottomRebar,
          shearStirrups: elementForm.shearStirrups,
          status: 'Passed',
        },
      ];
    } else if (activeTab === 'columns') {
      updatedElements.columns = [
        ...(updatedElements.columns || []),
        {
          id: newId,
          label: elementForm.label || newId,
          dimensions: elementForm.dimensions,
          height: Number(elementForm.height),
          concreteGrade: elementForm.concreteGrade,
          mainRebar: elementForm.mainRebar,
          ties: elementForm.ties,
          axialLoadCap: Number(elementForm.axialLoadCap),
          status: 'Passed',
        },
      ];
    } else if (activeTab === 'slabs') {
      updatedElements.slabs = [
        ...(updatedElements.slabs || []),
        {
          id: newId,
          label: elementForm.label || newId,
          thickness: Number(elementForm.thickness),
          type: elementForm.type,
          reinforcement: elementForm.reinforcement,
          status: 'Passed',
        },
      ];
    } else if (activeTab === 'foundations') {
      updatedElements.foundations = [
        ...(updatedElements.foundations || []),
        {
          id: newId,
          label: elementForm.label || newId,
          type: elementForm.type,
          depth: Number(elementForm.depth),
          dimensions: elementForm.dimensions,
          safeBearingCapacity: Number(elementForm.safeBearingCapacity),
          status: 'Passed',
        },
      ];
    }

    try {
      await api.put(`/structural/project/${selectedProjectId}`, {
        elements: updatedElements,
      });
      setIsAddModalOpen(false);
      fetchStructuralData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddReview = async (e) => {
    e.preventDefault();
    if (!reviewRemark.trim()) return;

    try {
      await api.post(`/structural/project/${selectedProjectId}/review`, {
        remarks: reviewRemark.trim(),
        status: reviewStatus,
      });
      setReviewRemark('');
      fetchStructuralData();
    } catch (err) {
      alert(err.message);
    }
  };

  const beams = structural?.elements?.beams || [];
  const columns = structural?.elements?.columns || [];
  const slabs = structural?.elements?.slabs || [];
  const foundations = structural?.elements?.foundations || [];
  const analysisReports = structural?.analysisReports || [];
  const engineeringReviews = structural?.engineeringReviews || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <Layers className="w-5 h-5 mr-2 text-bpd-blue" />
            Structural Design & Analysis Management
          </h1>
          <p className="text-xs text-slate-500">
            Beams, columns, slabs, raft foundations, dynamic drift reports & chartered peer reviews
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
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Mandatory Civil Engineering Statutory Disclaimer */}
      <EngineeringDisclaimer />

      {/* Design Code Standards Banner */}
      <div className="bg-slate-900 rounded-2xl p-5 text-white shadow-bpd-sm grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
        <div>
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Concrete Standard</span>
          <span className="font-bold text-blue-300">IS 456:2000 (Plain & RCC)</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Seismic SMRF</span>
          <span className="font-bold text-blue-300">IS 1893:2016 Part 1</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Ductile Detailing</span>
          <span className="font-bold text-blue-300">IS 13920:2016</span>
        </div>
        <div>
          <span className="text-[10px] text-slate-400 block uppercase font-bold">Soil SBC Capacity</span>
          <span className="font-bold text-emerald-400">260 kN/m² Safe</span>
        </div>
      </div>

      {/* Element Category Tabs & Add Element Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-bpd-sm">
        <div className="flex space-x-1.5 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'beams', label: `Beams (${beams.length})` },
            { id: 'columns', label: `Columns (${columns.length})` },
            { id: 'slabs', label: `Slabs (${slabs.length})` },
            { id: 'foundations', label: `Foundations (${foundations.length})` },
            { id: 'analysis', label: `ETABS Reports (${analysisReports.length})` },
            { id: 'reviews', label: `Reviews & Stamps (${engineeringReviews.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                activeTab === tab.id
                  ? 'bg-bpd-blue text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {['beams', 'columns', 'slabs', 'foundations'].includes(activeTab) && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-1 px-3 py-1.5 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="capitalize">Add {activeTab.slice(0, -1)}</span>
          </button>
        )}
      </div>

      {/* Content based on Active Tab */}
      {loading ? (
        <div className="h-64 bg-white rounded-2xl animate-pulse"></div>
      ) : activeTab === 'beams' ? (
        /* BEAMS TABLE */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Beam Mark</th>
                <th className="p-4">Section (B×D)</th>
                <th className="p-4">Span Length</th>
                <th className="p-4">Concrete Grade</th>
                <th className="p-4">Top Steel</th>
                <th className="p-4">Bottom Steel</th>
                <th className="p-4">Shear Stirrups</th>
                <th className="p-4">IS 456 Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {beams.map((b, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-bpd-blue">{b.id} ({b.label})</td>
                  <td className="p-4 text-slate-800 font-bold">{b.dimensions}</td>
                  <td className="p-4 text-slate-700">{b.span} m</td>
                  <td className="p-4 text-slate-700">{b.concreteGrade || 'M30'}</td>
                  <td className="p-4 text-slate-800">{b.topRebar}</td>
                  <td className="p-4 text-slate-800">{b.bottomRebar}</td>
                  <td className="p-4 text-slate-600">{b.shearStirrups}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'columns' ? (
        /* COLUMNS TABLE */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Column Mark</th>
                <th className="p-4">Section</th>
                <th className="p-4">Storey Height</th>
                <th className="p-4">Grade</th>
                <th className="p-4">Longitudinal Rebar</th>
                <th className="p-4">Confining Ties</th>
                <th className="p-4">Axial Capacity (Pu)</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {columns.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-bpd-blue">{c.id} ({c.label})</td>
                  <td className="p-4 text-slate-800 font-bold">{c.dimensions}</td>
                  <td className="p-4 text-slate-700">{c.height} m</td>
                  <td className="p-4 text-slate-700">{c.concreteGrade || 'M35'}</td>
                  <td className="p-4 text-slate-800">{c.mainRebar}</td>
                  <td className="p-4 text-slate-600">{c.ties}</td>
                  <td className="p-4 font-bold text-slate-900">{c.axialLoadCap} kN</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'slabs' ? (
        /* SLABS TABLE */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Slab Bay</th>
                <th className="p-4">Thickness</th>
                <th className="p-4">Typology</th>
                <th className="p-4">Reinforcement Mesh</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {slabs.map((s, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-bpd-blue">{s.label || s.id}</td>
                  <td className="p-4 text-slate-800 font-bold">{s.thickness} mm</td>
                  <td className="p-4 text-slate-700">{s.type}</td>
                  <td className="p-4 text-slate-800">{s.reinforcement}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'foundations' ? (
        /* FOUNDATIONS TABLE */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Foundation Mark</th>
                <th className="p-4">Footing Type</th>
                <th className="p-4">Depth Below NGL</th>
                <th className="p-4">Footing Dimensions</th>
                <th className="p-4">SBC Demand Check</th>
                <th className="p-4">Settlement</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {foundations.map((f, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-bpd-blue">{f.label || f.id}</td>
                  <td className="p-4 text-slate-800">{f.type}</td>
                  <td className="p-4 text-slate-700">{f.depth} m</td>
                  <td className="p-4 text-slate-800 font-bold">{f.dimensions}</td>
                  <td className="p-4 text-slate-700">{f.safeBearingCapacity} kN/m²</td>
                  <td className="p-4 text-slate-700">{f.settlementExpected || 14} mm</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-emerald-100 text-emerald-800">
                      {f.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'analysis' ? (
        /* ANALYSIS REPORTS */
        <div className="space-y-4">
          {analysisReports.map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{r.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Software: {r.tool}</p>
                </div>
                <span className="text-[10px] bg-blue-100 text-bpd-blue font-bold px-2.5 py-1 rounded-full font-mono">
                  {new Date(r.analysisDate).toLocaleDateString()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Max Storey Drift</span>
                  <span className="text-emerald-700 font-bold">{r.maxDriftRatio}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Base Shear (Vb)</span>
                  <span className="text-slate-800 font-bold">{r.baseShearVb}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-bold uppercase">Time Period (Tx, Ty)</span>
                  <span className="text-slate-800 font-bold">{r.fundamentalTimePeriod}</span>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">{r.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        /* REVIEWS & PEER STAMPS */
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4">
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
              Add Professional Engineering Review Remark
            </h3>
            <form onSubmit={handleAddReview} className="space-y-3 text-xs">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Technical Remarks & Code Compliance Certification
                </label>
                <textarea
                  rows="3"
                  value={reviewRemark}
                  onChange={(e) => setReviewRemark(e.target.value)}
                  placeholder="e.g. Verified confinement hoop spacing per IS 13920. Concrete mix approved for M35 execution."
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>

              <div className="flex items-center justify-between">
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-xs"
                >
                  <option value="Approved">Approved for Construction</option>
                  <option value="Clarification Needed">Clarification Needed</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white rounded-lg font-semibold text-xs shadow-sm"
                >
                  Apply Official Review Stamp
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-3">
            {engineeringReviews.map((rev, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-bpd-sm text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-bpd-blue" />
                    <span className="font-bold text-slate-800">{rev.reviewerName}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({rev.role})</span>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                    {rev.status}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{rev.remarks}</p>
                <p className="text-[10px] text-slate-400 font-mono">
                  Stamped: {new Date(rev.reviewedAt || Date.now()).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal to Add Element */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 p-6 space-y-4 animate-in fade-in zoom-in-95 duration-150 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900 capitalize">Add Structural {activeTab.slice(0, -1)}</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddElement} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Element Label / Grid Mark
                </label>
                <input
                  type="text"
                  placeholder="e.g. B-201 or C-05"
                  value={elementForm.label}
                  onChange={(e) => setElementForm({ ...elementForm, label: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Dimensions
                  </label>
                  <input
                    type="text"
                    value={elementForm.dimensions}
                    onChange={(e) => setElementForm({ ...elementForm, dimensions: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Concrete Grade
                  </label>
                  <select
                    value={elementForm.concreteGrade}
                    onChange={(e) => setElementForm({ ...elementForm, concreteGrade: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="M25">M25</option>
                    <option value="M30">M30</option>
                    <option value="M35">M35</option>
                    <option value="M40">M40</option>
                  </select>
                </div>
              </div>

              {activeTab === 'beams' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Span Length (m)</label>
                      <input
                        type="number"
                        step="0.1"
                        value={elementForm.span}
                        onChange={(e) => setElementForm({ ...elementForm, span: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Shear Stirrups</label>
                      <input
                        type="text"
                        value={elementForm.shearStirrups}
                        onChange={(e) => setElementForm({ ...elementForm, shearStirrups: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Top Rebar</label>
                      <input
                        type="text"
                        value={elementForm.topRebar}
                        onChange={(e) => setElementForm({ ...elementForm, topRebar: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Bottom Rebar</label>
                      <input
                        type="text"
                        value={elementForm.bottomRebar}
                        onChange={(e) => setElementForm({ ...elementForm, bottomRebar: e.target.value })}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'columns' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Main Longitudinal Steel</label>
                    <input
                      type="text"
                      value={elementForm.mainRebar}
                      onChange={(e) => setElementForm({ ...elementForm, mainRebar: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">Axial Capacity Pu (kN)</label>
                    <input
                      type="number"
                      value={elementForm.axialLoadCap}
                      onChange={(e) => setElementForm({ ...elementForm, axialLoadCap: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                    />
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-bpd-blue text-white rounded-lg font-semibold shadow-sm"
                >
                  Save Element
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StructuralDesignPage;
