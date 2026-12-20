import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FolderKanban,
  Plus,
  Search,
  Filter,
  LayoutGrid,
  List,
  Edit2,
  Trash2,
  Building2,
  Calendar,
  Layers,
  MapPin,
  CheckCircle2,
  Clock,
  Boxes,
  Compass,
  ArrowRight,
  X,
  AlertCircle,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [isModalOpen, setIsModalOpen] = useState(searchParams.get('create') === 'true');
  const [editingProject, setEditingProject] = useState(null);

  const { user } = useAuth();
  const navigate = useNavigate();

  // Project form state
  const [formData, setFormData] = useState({
    name: '',
    clientName: '',
    buildingType: 'Commercial',
    location: 'Plot 45, Cybercity IT Park, Bangalore',
    plotArea: 3200,
    builtUpArea: 7500,
    floors: 5,
    description: '',
    status: 'In Design',
    priority: 'High',
    estimatedBudget: 65000000,
  });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (typeFilter !== 'All') params.buildingType = typeFilter;
      if (searchTerm) params.search = searchTerm;

      const res = await api.get('/projects', { params });
      setProjects(res.projects || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [statusFilter, typeFilter, searchTerm]);

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setFormData({
      name: '',
      clientName: '',
      buildingType: 'Commercial',
      location: 'Plot 45, Cybercity IT Park, Bangalore',
      plotArea: 3200,
      builtUpArea: 7500,
      floors: 5,
      description: 'Multi-story sustainable building with seismic SMRF frame and high-efficiency double glazing.',
      status: 'In Design',
      priority: 'High',
      estimatedBudget: 65000000,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p, e) => {
    e.stopPropagation();
    setEditingProject(p);
    setFormData({
      name: p.name,
      clientName: p.clientName,
      buildingType: p.buildingType,
      location: typeof p.location === 'object' ? `${p.location.address}, ${p.location.city}` : p.location,
      plotArea: p.plotArea,
      builtUpArea: p.builtUpArea,
      floors: p.floors,
      description: p.description,
      status: p.status,
      priority: p.priority,
      estimatedBudget: p.estimatedBudget,
    });
    setIsModalOpen(true);
  };

  const handleDeleteProject = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to permanently delete this project dossier and its associated drawings?')) {
      try {
        await api.delete(`/projects/${id}`);
        fetchProjects();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    try {
      if (editingProject) {
        await api.put(`/projects/${editingProject._id}`, formData);
      } else {
        await api.post('/projects', formData);
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy">Civil Engineering Projects Directory</h1>
          <p className="text-xs text-slate-500">
            CRUD operations, structural documentation, and team allocation
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* View mode toggle */}
          <div className="bg-white border border-slate-200 rounded-lg p-1 flex space-x-1 shadow-bpd-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-slate-600'}`}
              title="Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded ${viewMode === 'table' ? 'bg-bpd-blue text-white' : 'text-slate-400 hover:text-slate-600'}`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          {['ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER'].includes(user?.role) && (
            <button
              onClick={handleOpenCreateModal}
              className="flex items-center space-x-1.5 px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Create Project</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-bpd-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 flex-1 max-w-sm">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by project name, client, code..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center space-x-1">
            <span className="text-slate-400 font-semibold text-[11px]">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700"
            >
              <option value="All">All Statuses</option>
              <option value="Planning">Planning</option>
              <option value="In Design">In Design</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="flex items-center space-x-1">
            <span className="text-slate-400 font-semibold text-[11px]">Building Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-700"
            >
              <option value="All">All Types</option>
              <option value="Commercial">Commercial</option>
              <option value="Residential">Residential</option>
              <option value="Industrial">Industrial</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Institutional">Institutional</option>
            </select>
          </div>
        </div>
      </div>

      {/* Projects View */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-72 bg-white rounded-xl"></div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
          <FolderKanban className="w-12 h-12 mx-auto text-slate-300" />
          <h3 className="font-bold text-base text-slate-700">No Projects Found</h3>
          <p className="text-xs">Try adjusting your search criteria or register a new project.</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p._id}
              onClick={() => navigate(`/projects/${p._id}`)}
              className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm hover:shadow-bpd-md transition-all overflow-hidden flex flex-col cursor-pointer group"
            >
              {/* Thumbnail header */}
              <div className="h-44 relative overflow-hidden bg-slate-900">
                <img
                  src={p.thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                />
                <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                  <span className="bg-bpd-navy/90 text-white font-mono font-bold text-[10px] px-2 py-0.5 rounded shadow-sm backdrop-blur-xs">
                    {p.projectCode}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded shadow-sm ${
                      p.status === 'Approved'
                        ? 'bg-emerald-500 text-white'
                        : p.status === 'In Design'
                        ? 'bg-bpd-blue text-white'
                        : p.status === 'Under Review'
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-600 text-white'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>

                {user?.role === 'ADMIN' && (
                  <div className="absolute top-3 right-3 flex space-x-1">
                    <button
                      onClick={(e) => handleOpenEditModal(p, e)}
                      className="p-1.5 bg-white/90 hover:bg-white text-slate-700 rounded shadow-xs"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => handleDeleteProject(p._id, e)}
                      className="p-1.5 bg-rose-600/90 hover:bg-rose-600 text-white rounded shadow-xs"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-bpd-blue transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                {/* Engineering specs badges */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-[11px]">
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Built-up</span>
                    <span className="font-mono font-semibold text-slate-800">{p.builtUpArea} m²</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Floors</span>
                    <span className="font-mono font-semibold text-slate-800">{p.floors} Floors</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase font-bold">Type</span>
                    <span className="font-semibold text-slate-800 truncate block">{p.buildingType}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-slate-500 font-medium">Design Completion</span>
                    <span className="font-mono font-bold text-bpd-blue">{p.progressPercentage || 25}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-bpd-blue h-full rounded-full"
                      style={{ width: `${p.progressPercentage || 25}%` }}
                    ></div>
                  </div>
                </div>

                {/* Footer launch links */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/architectural?project=${p._id}`);
                      }}
                      className="text-bpd-blue hover:text-bpd-blue-hover font-semibold flex items-center space-x-1"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>2D Plan</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/studio?project=${p._id}`);
                      }}
                      className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center space-x-1"
                    >
                      <Boxes className="w-3.5 h-3.5" />
                      <span>3D Studio</span>
                    </button>
                  </div>

                  <span className="text-slate-400 group-hover:text-bpd-blue flex items-center text-xs font-semibold">
                    Details &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Project Code</th>
                <th className="p-4">Project Name</th>
                <th className="p-4">Client</th>
                <th className="p-4">Type</th>
                <th className="p-4">Floors</th>
                <th className="p-4">Built-up</th>
                <th className="p-4">Status</th>
                <th className="p-4">Progress</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((p) => (
                <tr
                  key={p._id}
                  onClick={() => navigate(`/projects/${p._id}`)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-mono font-bold text-bpd-blue">{p.projectCode}</td>
                  <td className="p-4 font-bold text-slate-900">{p.name}</td>
                  <td className="p-4 text-slate-600">{p.clientName}</td>
                  <td className="p-4 text-slate-600">{p.buildingType}</td>
                  <td className="p-4 font-mono text-slate-700">{p.floors}</td>
                  <td className="p-4 font-mono text-slate-700">{p.builtUpArea} m²</td>
                  <td className="p-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        p.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : p.status === 'In Design'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-bpd-blue">{p.progressPercentage || 25}%</td>
                  <td className="p-4 text-right">
                    <button
                      onClick={(e) => handleOpenEditModal(p, e)}
                      className="p-1 text-slate-400 hover:text-slate-700 mr-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    {user?.role === 'ADMIN' && (
                      <button
                        onClick={(e) => handleDeleteProject(p._id, e)}
                        className="p-1 text-rose-400 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Create / Edit Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="px-6 py-4 bg-bpd-navy text-white flex items-center justify-between border-b border-white/10">
              <h3 className="font-bold text-sm text-white">
                {editingProject ? 'Edit Engineering Project' : 'Register New Civil Project'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 space-y-4 text-xs max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g. Prism Tech City Tower"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Client Name / Developer
                  </label>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    required
                    placeholder="e.g. Apex Realty Holdings"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Building Type
                  </label>
                  <select
                    value={formData.buildingType}
                    onChange={(e) => setFormData({ ...formData, buildingType: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Institutional">Institutional</option>
                    <option value="Mixed-Use">Mixed-Use</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Number of Floors
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={formData.floors}
                    onChange={(e) => setFormData({ ...formData, floors: parseInt(e.target.value) || 1 })}
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Project Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Design">In Design</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Approved">Approved</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Plot Area (m²)
                  </label>
                  <input
                    type="number"
                    value={formData.plotArea}
                    onChange={(e) => setFormData({ ...formData, plotArea: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Built-up Area (m²)
                  </label>
                  <input
                    type="number"
                    value={formData.builtUpArea}
                    onChange={(e) => setFormData({ ...formData, builtUpArea: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Location / Site Address
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Plot 42, Outer Ring Road, Bangalore"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Project Description & Specifications
                </label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white rounded-lg font-semibold transition-colors shadow-sm"
                >
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
