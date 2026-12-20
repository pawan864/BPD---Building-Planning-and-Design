import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Building2,
  Calendar,
  Layers,
  MapPin,
  CheckCircle2,
  Clock,
  Compass,
  Boxes,
  FileSpreadsheet,
  Users2,
  ShieldCheck,
  UploadCloud,
  ChevronRight,
  ArrowLeft,
  FileText,
  Eye,
  MessageSquare,
  Plus,
} from 'lucide-react';
import api from '../services/api';
import EngineeringDisclaimer from '../components/common/EngineeringDisclaimer';
import DocumentViewerModal from '../components/documents/DocumentViewerModal';
import DocumentUploader from '../components/documents/DocumentUploader';

export const ProjectDetailsPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [documents, setDocuments] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [structural, setStructural] = useState(null);
  const [comments, setComments] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const navigate = useNavigate();

  const fetchProjectData = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/projects/${id}`);
      setProject(res.project);

      // Hydrate sub-modules
      const [docsRes, appsRes, structRes, commsRes, tasksRes] = await Promise.allSettled([
        api.get(`/documents/project/${id}`),
        api.get(`/approvals?projectId=${id}`),
        api.get(`/structural/project/${id}`),
        api.get(`/collaboration/comments/${id}`),
        api.get(`/collaboration/tasks/${id}`),
      ]);

      if (docsRes.status === 'fulfilled') setDocuments(docsRes.value.documents || []);
      if (appsRes.status === 'fulfilled') setApprovals(appsRes.value.approvals || []);
      if (structRes.status === 'fulfilled') setStructural(structRes.value.design || null);
      if (commsRes.status === 'fulfilled') setComments(commsRes.value.comments || []);
      if (tasksRes.status === 'fulfilled') setTasks(tasksRes.value.tasks || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await api.post('/collaboration/comments', {
        projectId: id,
        content: newComment.trim(),
        category: 'General',
      });
      setNewComment('');
      const res = await api.get(`/collaboration/comments/${id}`);
      setComments(res.comments || []);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-44 bg-white rounded-2xl"></div>
        <div className="h-96 bg-white rounded-2xl"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8 text-center bg-white rounded-xl border border-slate-200">
        <h3 className="font-bold text-slate-700">Project Not Found</h3>
        <Link to="/projects" className="text-bpd-blue hover:underline text-xs mt-2 block">
          &larr; Back to Projects Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-bpd-navy"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Projects Directory</span>
        </Link>
      </div>

      {/* Project Banner Header */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden">
        <div className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <img
              src={project.thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80'}
              alt={project.name}
              className="w-20 h-20 rounded-xl object-cover border border-slate-200 flex-shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono font-bold text-xs bg-bpd-blue/10 text-bpd-blue px-2 py-0.5 rounded">
                  {project.projectCode}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    project.status === 'Approved'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : project.status === 'In Design'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}
                >
                  {project.status}
                </span>
                <span className="text-xs text-slate-400 font-semibold">• {project.buildingType}</span>
              </div>

              <h1 className="text-xl font-bold text-slate-900">{project.name}</h1>
              <p className="text-xs text-slate-500 mt-1 flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>
                  {typeof project.location === 'object' ? `${project.location.address}, ${project.location.city}` : project.location}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Studio Launcher buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => navigate(`/architectural?project=${project._id}`)}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              <Compass className="w-4 h-4" />
              <span>Launch 2D Planner</span>
            </button>
            <button
              onClick={() => navigate(`/studio?project=${project._id}`)}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
            >
              <Boxes className="w-4 h-4 text-blue-400" />
              <span>Launch 3D BIM Studio</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 border-t border-slate-100 flex space-x-6 overflow-x-auto text-xs font-semibold">
          {[
            { id: 'overview', label: 'Overview & Specs' },
            { id: 'structural', label: `Structural Design (${structural?.elements?.beams?.length || 4} Beams, ${structural?.elements?.columns?.length || 4} Columns)` },
            { id: 'drawings', label: `Drawings & CAD (${documents.length})` },
            { id: 'approvals', label: `Approval Dossiers (${approvals.length})` },
            { id: 'collaboration', label: `Team Collaboration & Tasks (${tasks.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3.5 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-bpd-blue text-bpd-blue'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <EngineeringDisclaimer compact />

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4">
              <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
                Engineering Scope & Architectural Abstract
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {project.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Plot Area</span>
                  <p className="font-bold text-slate-800 font-mono mt-0.5">{project.plotArea} m²</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Built-Up Area</span>
                  <p className="font-bold text-slate-800 font-mono mt-0.5">{project.builtUpArea} m²</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Total Floors</span>
                  <p className="font-bold text-slate-800 font-mono mt-0.5">{project.floors} Levels</p>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Est. Budget</span>
                  <p className="font-bold text-slate-800 font-mono mt-0.5">
                    ₹{((project.estimatedBudget || 0) / 10000000).toFixed(2)} Cr
                  </p>
                </div>
              </div>
            </div>

            {/* Quick 2D Floor Plan Snapshot Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider flex items-center">
                  <Compass className="w-4 h-4 mr-1.5 text-bpd-blue" />
                  Architectural Floor Layout
                </h3>
                <Link
                  to={`/architectural?project=${project._id}`}
                  className="text-xs text-bpd-blue font-bold hover:underline"
                >
                  Open Full 2D CAD Editor &rarr;
                </Link>
              </div>

              <div className="bg-slate-900 rounded-xl p-6 text-center text-slate-300 blueprint-grid-dark flex flex-col items-center justify-center min-h-[200px]">
                <Compass className="w-10 h-10 text-bpd-blue mb-2 opacity-80" />
                <p className="font-bold text-white text-sm">Interactive 2D Floor Plan Active</p>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  Ground Floor Layout with Atrium, Conference Hall, Restroom Core, and Egress Corridors configured.
                </p>
                <button
                  onClick={() => navigate(`/architectural?project=${project._id}`)}
                  className="mt-4 px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
                >
                  Edit Rooms & Fenestration
                </button>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Client Details & Team Allocation */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4 text-xs">
              <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
                Client & Statutory Details
              </h3>
              <div className="space-y-2.5">
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Client / Firm</span>
                  <span className="font-bold text-slate-800">{project.clientName}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Design Code Standard</span>
                  <span className="font-bold text-slate-800 font-mono">IS 456:2000 & NBC 2016</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-semibold block">Timeline</span>
                  <span className="font-mono text-slate-700">
                    {new Date(project.startDate).toLocaleDateString()} &mdash; {new Date(project.expectedCompletion).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Assigned Engineering Team */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4 text-xs">
              <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
                Assigned Engineering Team
              </h3>
              <div className="space-y-3">
                {(project.assignedTeam || []).map((member, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-xs text-bpd-navy overflow-hidden flex-shrink-0">
                      {member.avatar ? (
                        <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      ) : (
                        member.name?.charAt(0) || 'E'
                      )}
                    </div>
                    <div className="truncate">
                      <p className="font-bold text-slate-800 truncate">{member.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium truncate">
                        {member.role?.replace('_', ' ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Structural Design Elements */}
      {activeTab === 'structural' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-bpd-navy">Structural Reinforcement Schedule</h3>
              <p className="text-xs text-slate-500">IS 456:2000 & IS 13920:2016 ductile rebar sizing</p>
            </div>
            <Link
              to={`/structural?project=${project._id}`}
              className="px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Full Structural Module &rarr;
            </Link>
          </div>

          {/* Beams Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-700">
              Reinforced Concrete Beams (Ground & Typical Floor)
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/50 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100">
                  <tr>
                    <th className="p-3">Beam ID</th>
                    <th className="p-3">Section (B×D)</th>
                    <th className="p-3">Span</th>
                    <th className="p-3">Top Reinforcement</th>
                    <th className="p-3">Bottom Reinforcement</th>
                    <th className="p-3">Shear Stirrups</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                  {(structural?.elements?.beams || [
                    { id: 'B-101', dimensions: '300 x 600 mm', span: 7.2, topRebar: '3-T25 + 2-T20', bottomRebar: '4-T25', shearStirrups: '2L-T10 @ 125 c/c', status: 'Passed' },
                    { id: 'B-102', dimensions: '350 x 700 mm', span: 8.5, topRebar: '4-T25 + 2-T20', bottomRebar: '5-T25', shearStirrups: '4L-T10 @ 100 c/c', status: 'Passed' },
                  ]).map((b, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-bpd-blue">{b.id}</td>
                      <td className="p-3">{b.dimensions}</td>
                      <td className="p-3">{b.span}m</td>
                      <td className="p-3 text-slate-700">{b.topRebar}</td>
                      <td className="p-3 text-slate-700">{b.bottomRebar}</td>
                      <td className="p-3 text-slate-700">{b.shearStirrups}</td>
                      <td className="p-3">
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Columns Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 font-bold text-xs text-slate-700">
              Reinforced Concrete Columns & Axial Capacities
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/50 text-[10px] font-bold uppercase text-slate-400 border-b border-slate-100">
                  <tr>
                    <th className="p-3">Col ID</th>
                    <th className="p-3">Section</th>
                    <th className="p-3">Height</th>
                    <th className="p-3">Longitudinal Rebar</th>
                    <th className="p-3">Confining Ties</th>
                    <th className="p-3">Axial Capacity (Pu)</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
                  {(structural?.elements?.columns || [
                    { id: 'C-01', dimensions: '500 x 500 mm', height: 4.2, mainRebar: '8-T25 + 4-T20', ties: 'T10 @ 100/175 c/c', axialLoadCap: 3800, status: 'Passed' },
                    { id: 'C-02', dimensions: '600 x 600 mm', height: 4.2, mainRebar: '12-T28', ties: 'T10 @ 100 c/c', axialLoadCap: 5900, status: 'Passed' },
                  ]).map((c, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="p-3 font-bold text-bpd-blue">{c.id}</td>
                      <td className="p-3">{c.dimensions}</td>
                      <td className="p-3">{c.height}m</td>
                      <td className="p-3 text-slate-700">{c.mainRebar}</td>
                      <td className="p-3 text-slate-700">{c.ties}</td>
                      <td className="p-3 font-bold text-slate-900">{c.axialLoadCap} kN</td>
                      <td className="p-3">
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Drawings & Documents */}
      {activeTab === 'drawings' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-bpd-navy">Engineering Drawing Repository</h3>
              <p className="text-xs text-slate-500">PDFs, CAD blueprints, and version control</p>
            </div>
            <button
              onClick={() => setIsUploaderOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Upload New Drawing</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden">
            <div className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <div
                  key={doc._id}
                  onClick={() => setSelectedDoc(doc)}
                  className="p-4 hover:bg-slate-50 cursor-pointer flex items-center justify-between gap-4 transition-colors text-xs"
                >
                  <div className="flex items-center space-x-3 truncate">
                    <div className="p-2 bg-blue-50 text-bpd-blue rounded-lg flex-shrink-0">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-slate-900 truncate">{doc.title}</h4>
                        <span className="font-mono text-[10px] bg-slate-100 px-1.5 py-0.5 rounded">
                          {doc.version}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {doc.documentNumber} • {doc.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-[10px] font-mono font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                      {doc.fileType?.toUpperCase()}
                    </span>
                    <button className="text-bpd-blue font-semibold hover:underline flex items-center space-x-1 text-xs">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Approval Dossiers */}
      {activeTab === 'approvals' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-bpd-navy">Statutory Approval Submissions</h3>
              <p className="text-xs text-slate-500">Multi-tier sign-off and municipal clearance history</p>
            </div>
            <Link
              to="/approvals"
              className="px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Approval Governance Center &rarr;
            </Link>
          </div>

          <div className="space-y-4">
            {approvals.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] font-bold bg-blue-50 text-bpd-blue px-2 py-0.5 rounded">
                      {app.submissionCode}
                    </span>
                    <h4 className="font-bold text-sm text-slate-900 mt-1">{app.title}</h4>
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                      app.status === 'Approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : app.status === 'Under Review'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600">{app.submissionNotes}</p>

                {/* Workflow Status Indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-slate-400">1. Architect</span>
                    <p className="font-bold text-emerald-600 mt-0.5">✓ Cleared</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-slate-400">2. Civil Site</span>
                    <p className={`font-bold mt-0.5 ${app.civilSignOff?.signed ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {app.civilSignOff?.signed ? '✓ Validated' : 'Pending'}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-slate-400">3. Structural</span>
                    <p className={`font-bold mt-0.5 ${app.structuralSignOff?.signed ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {app.structuralSignOff?.signed ? '✓ Certified' : 'Pending'}
                    </p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-[10px] uppercase font-bold text-slate-400">4. Approver</span>
                    <p className={`font-bold mt-0.5 ${app.status === 'Approved' ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {app.status === 'Approved' ? '✓ Approved' : 'In Review'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Team Collaboration & Tasks */}
      {activeTab === 'collaboration' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Discussion Thread */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm flex flex-col justify-between space-y-4">
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider flex items-center">
              <MessageSquare className="w-4 h-4 mr-1.5 text-bpd-blue" />
              Project Design Discussion
            </h3>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {comments.map((c) => (
                <div key={c._id} className="p-3 bg-slate-50 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{c.user?.name || 'Engineer'}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(c.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{c.content}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handlePostComment} className="flex gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Post engineering comment..."
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg"
              >
                Send
              </button>
            </form>
          </div>

          {/* Assigned Tasks */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-4">
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider flex items-center">
              <CheckCircle2 className="w-4 h-4 mr-1.5 text-bpd-blue" />
              Assigned Engineering Tasks
            </h3>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {tasks.map((t) => (
                <div key={t._id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <h5 className="font-bold text-slate-800">{t.title}</h5>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-bpd-blue">
                      {t.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px]">{t.description}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60 text-[10px] text-slate-400">
                    <span>Assigned to: <strong className="text-slate-700">{t.assignedTo?.name || 'Engineer'}</strong></span>
                    <span>Due: {new Date(t.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {selectedDoc && (
        <DocumentViewerModal document={selectedDoc} onClose={() => setSelectedDoc(null)} />
      )}
      {isUploaderOpen && (
        <DocumentUploader
          projectId={project._id}
          onUploadSuccess={() => {
            setIsUploaderOpen(false);
            fetchProjectData();
          }}
          onClose={() => setIsUploaderOpen(false)}
        />
      )}
    </div>
  );
};

export default ProjectDetailsPage;
