import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  Compass,
  CheckCircle2,
  Clock,
  Boxes,
  UploadCloud,
  FileSpreadsheet,
  ArrowRight,
  TrendingUp,
  AlertCircle,
  Calendar,
  Layers,
  Sparkles,
  Plus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import api from '../services/api';
import StatCard from '../components/common/StatCard';
import EngineeringDisclaimer from '../components/common/EngineeringDisclaimer';

export const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const res = await api.get('/projects/dashboard/stats');
        setData(res);
      } catch (err) {
        setError(err.message || 'Failed to load dashboard metrics');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-20 bg-white rounded-xl"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-28 bg-white rounded-xl"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-80 bg-white rounded-xl"></div>
          <div className="h-80 bg-white rounded-xl"></div>
        </div>
      </div>
    );
  }

  const kpis = data?.kpis || { totalProjects: 4, inDesign: 1, underReview: 1, approved: 1 };
  const activeProjects = data?.activeProjects || [];
  const progressChartData = data?.progressChartData || [];
  const statusDistribution = data?.statusDistribution || [];
  const upcomingMilestones = data?.upcomingMilestones || [];
  const recentActivities = data?.recentActivities || [];
  const recentDrawings = data?.recentDrawings || [];

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="bg-gradient-to-r from-bpd-navy via-bpd-navy-dark to-slate-900 rounded-2xl p-6 text-white shadow-bpd-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-bold font-mono">
              BPD CIVIL HUB v2.5
            </span>
            <span className="text-slate-400 text-xs">Live Engineering Synchronization</span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-1">Civil & Architectural Dashboard</h1>
          <p className="text-xs text-slate-300 mt-0.5">
            Managing building planning, structural documentation, 2D/3D BIM studio & statutory workflows.
          </p>
        </div>

        {/* Quick Actions Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => navigate('/projects?create=true')}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>

          <Link
            to="/studio"
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold rounded-lg transition-all"
          >
            <Boxes className="w-3.5 h-3.5 text-blue-300" />
            <span>3D BIM Studio</span>
          </Link>

          <Link
            to="/documents"
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold rounded-lg transition-all"
          >
            <UploadCloud className="w-3.5 h-3.5 text-blue-300" />
            <span>Upload Drawing</span>
          </Link>
        </div>
      </div>

      {/* Engineering Statutory Notice */}
      <EngineeringDisclaimer compact />

      {/* KPI Cards (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Projects"
          value={kpis.totalProjects}
          change="+12% YOY"
          isPositive={true}
          icon={FolderKanban}
          color="navy"
          subtext="Under active civil engineering management"
        />
        <StatCard
          title="In Design Phase"
          value={kpis.inDesign}
          change="3 in CAD drafting"
          isPositive={true}
          icon={Compass}
          color="blue"
          subtext="Architectural & 2D layout planning"
        />
        <StatCard
          title="Under Review"
          value={kpis.underReview}
          change="Pending peer check"
          isPositive={false}
          icon={Clock}
          color="orange"
          subtext="Awaiting civil & structural sign-off"
        />
        <StatCard
          title="Approved Projects"
          value={kpis.approved}
          change="100% code compliant"
          isPositive={true}
          icon={CheckCircle2}
          color="green"
          subtext="Sanctioned for site construction"
        />
      </div>

      {/* Analytics Row: Project Progress Overview + Approval Status Donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Progress Overview (2 cols) */}
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-bpd-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
                Project Progress Overview
              </h3>
              <p className="text-xs text-slate-500">Pipeline progression across monthly milestones</p>
            </div>
            <span className="text-xs font-mono font-semibold text-bpd-blue bg-blue-50 px-2 py-1 rounded">
              Monthly Velocity
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#102A56',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '11px',
                  }}
                />
                <Bar dataKey="inDesign" name="In Design" fill="#2563EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="underReview" name="Under Review" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="approved" name="Approved" fill="#16A34A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Approval Status Distribution (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-bpd-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
              Approval Status
            </h3>
            <p className="text-xs text-slate-500">Statutory clearance breakdown</p>
          </div>

          <div className="h-48 w-full my-auto flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
            {statusDistribution.map((item) => (
              <div key={item.name} className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                <span className="text-slate-600 truncate">{item.name}</span>
                <span className="font-bold text-slate-900 ml-auto">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Operational Grid: Active Projects, Milestones, Activities, Recent Drawings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
                Active Projects Under Design
              </h3>
              <p className="text-xs text-slate-500">Live progress tracking and structural state</p>
            </div>
            <Link to="/projects" className="text-xs text-bpd-blue font-bold hover:underline">
              View All ({activeProjects.length}) &rarr;
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {activeProjects.map((p) => (
              <div
                key={p._id}
                onClick={() => navigate(`/projects/${p._id}`)}
                className="p-4 hover:bg-slate-50/80 cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-3">
                  <img
                    src={p.thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=200&q=80'}
                    alt={p.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0 border border-slate-200"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-xs font-bold text-slate-900 hover:text-bpd-blue">
                        {p.name}
                      </h4>
                      <span className="font-mono text-[10px] text-slate-400">
                        {p.projectCode}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Client: <span className="font-medium text-slate-700">{p.clientName}</span> | {p.buildingType} ({p.floors} Floors)
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-28">
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-400">Progress</span>
                      <span className="font-mono font-bold text-bpd-blue">{p.progressPercentage || 25}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-bpd-blue h-full rounded-full"
                        style={{ width: `${p.progressPercentage || 25}%` }}
                      ></div>
                    </div>
                  </div>

                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      p.status === 'Approved'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : p.status === 'In Design'
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : p.status === 'Under Review'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-slate-100 text-slate-700 border border-slate-200'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Milestones (1 col) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider mb-1">
              Upcoming Milestones
            </h3>
            <p className="text-xs text-slate-500 mb-4">Critical path engineering deadlines</p>

            <div className="space-y-3">
              {upcomingMilestones.map((m) => (
                <div key={m.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-800 line-clamp-1">{m.title}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        m.priority === 'Critical'
                          ? 'bg-red-100 text-red-700'
                          : m.priority === 'High'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {m.priority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1 text-slate-400" />
                      {m.date}
                    </span>
                    <span className="text-bpd-blue font-medium">{m.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Activity Feed & Recent Drawing Uploads */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-5">
          <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider mb-4">
            Recent Activity & Engineering Logs
          </h3>
          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div key={act.id} className="flex items-start space-x-3 text-xs">
                <div className="w-8 h-8 rounded-full bg-blue-50 text-bpd-blue flex items-center justify-center font-bold text-[11px] flex-shrink-0 border border-blue-100">
                  {act.user.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-slate-800 leading-snug">
                    <strong className="text-slate-900">{act.user}</strong> ({act.role}): {act.action}
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1">
                    {act.project} • {act.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Drawing Uploads */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-bpd-navy uppercase tracking-wider">
              Recent Drawings & BIM Files
            </h3>
            <Link to="/documents" className="text-xs text-bpd-blue font-bold hover:underline">
              Drawing Center &rarr;
            </Link>
          </div>

          <div className="space-y-2.5">
            {recentDrawings.slice(0, 4).map((doc) => (
              <div
                key={doc._id}
                onClick={() => navigate('/documents')}
                className="p-2.5 bg-slate-50 hover:bg-blue-50/50 rounded-xl border border-slate-100 cursor-pointer transition-colors flex items-center justify-between text-xs"
              >
                <div className="flex items-center space-x-2.5 truncate">
                  <FileSpreadsheet className="w-4 h-4 text-bpd-blue flex-shrink-0" />
                  <div className="truncate">
                    <p className="font-bold text-slate-800 truncate">{doc.title}</p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {doc.documentNumber} ({doc.version})
                    </p>
                  </div>
                </div>
                <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-mono font-bold flex-shrink-0">
                  {doc.fileType?.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
