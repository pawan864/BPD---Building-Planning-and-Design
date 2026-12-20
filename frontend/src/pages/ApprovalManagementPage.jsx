import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  FileText,
  User,
  ShieldCheck,
  Send,
  Building2,
  ArrowRight,
  Layers,
  History,
  Sparkles,
  Plus,
  MessageSquare,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const ApprovalManagementPage = () => {
  const [approvals, setApprovals] = useState([]);
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [actionComments, setActionComments] = useState('');
  const [isSubmittingAction, setIsSubmittingAction] = useState(false);
  const [isNewSubmissionOpen, setIsNewSubmissionOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [newSubData, setNewSubData] = useState({
    projectId: '',
    title: 'Phase 2 Building Structural & Architectural Sanction Dossier',
    submissionNotes: 'Full drawing set submitted for municipal statutory review and environmental sanction.',
  });

  const { user } = useAuth();

  const fetchApprovals = async () => {
    try {
      setLoading(true);
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      const res = await api.get('/approvals', { params });
      setApprovals(res.approvals || []);
      if (!selectedApproval && res.approvals?.length > 0) {
        setSelectedApproval(res.approvals[0]);
      } else if (selectedApproval) {
        const updated = (res.approvals || []).find((a) => a._id === selectedApproval._id);
        if (updated) setSelectedApproval(updated);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApprovals();
  }, [statusFilter]);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        const res = await api.get('/projects');
        setProjects(res.projects || []);
        if (res.projects?.length > 0 && !newSubData.projectId) {
          setNewSubData((prev) => ({ ...prev, projectId: res.projects[0]._id }));
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadProjects();
  }, []);

  const handleExecuteAction = async (actionType, decision = null) => {
    if (!selectedApproval) return;
    try {
      setIsSubmittingAction(true);
      await api.put(`/approvals/${selectedApproval._id}/action`, {
        actionType,
        decision,
        comments: actionComments.trim() || undefined,
      });

      if (decision === 'Approved') {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
        });
      }

      setActionComments('');
      await fetchApprovals();
    } catch (err) {
      alert(err.message || 'Action failed');
    } finally {
      setIsSubmittingAction(false);
    }
  };

  const handleCreateSubmission = async (e) => {
    e.preventDefault();
    try {
      await api.post('/approvals', newSubData);
      setIsNewSubmissionOpen(false);
      fetchApprovals();
    } catch (err) {
      alert(err.message);
    }
  };

  const getStatusBadge = (status) => {
    const config = {
      Approved: { bg: 'bg-emerald-50 text-emerald-700 border-emerald-200', icon: CheckCircle2 },
      'Under Review': { bg: 'bg-amber-50 text-amber-700 border-amber-200', icon: Clock },
      Submitted: { bg: 'bg-blue-50 text-blue-700 border-blue-200', icon: Send },
      'Changes Requested': { bg: 'bg-orange-50 text-orange-700 border-orange-200', icon: AlertCircle },
      Rejected: { bg: 'bg-red-50 text-red-700 border-red-200', icon: XCircle },
    };
    const c = config[status] || { bg: 'bg-slate-100 text-slate-700', icon: Clock };
    const Icon = c.icon;
    return (
      <span className={`inline-flex items-center space-x-1 text-[11px] font-bold px-2.5 py-1 rounded-full border ${c.bg}`}>
        <Icon className="w-3.5 h-3.5" />
        <span>{status}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <CheckCircle2 className="w-5 h-5 mr-2 text-bpd-blue" />
            Statutory Approval & Clearance Governance
          </h1>
          <p className="text-xs text-slate-500">
            Sequential 5-stage engineering sign-off workflow from Architect to Municipal Town Planning Authority
          </p>
        </div>

        {['ADMIN', 'ARCHITECT', 'CIVIL_ENGINEER'].includes(user?.role) && (
          <button
            onClick={() => setIsNewSubmissionOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Submit Design Dossier</span>
          </button>
        )}
      </div>

      {/* Main Split: Dossier List (1 col) + Active Dossier Details & Action Panel (2 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Dossiers List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-hidden flex flex-col h-[740px]">
          <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-700">
              Submissions ({approvals.length})
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs bg-white border border-slate-200 rounded px-2 py-1 font-medium"
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Changes Requested">Changes Requested</option>
            </select>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {approvals.map((app) => (
              <div
                key={app._id}
                onClick={() => setSelectedApproval(app)}
                className={`p-4 cursor-pointer transition-colors text-xs ${
                  selectedApproval?._id === app._id ? 'bg-blue-50/70 border-l-4 border-bpd-blue' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-[10px] font-bold text-bpd-blue">
                    {app.submissionCode}
                  </span>
                  {getStatusBadge(app.status)}
                </div>
                <h4 className="font-bold text-slate-900 mt-1 line-clamp-1">{app.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Project: {app.project?.name || 'Project'}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 font-mono">
                  <span>Stage: {app.currentStage}</span>
                  <span>{new Date(app.createdAt || Date.now()).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Active Dossier Deep View */}
        <div className="lg:col-span-2 space-y-6">
          {selectedApproval ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm p-6 space-y-6">
              {/* Dossier Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-mono font-bold text-xs bg-bpd-navy text-white px-2 py-0.5 rounded">
                      {selectedApproval.submissionCode}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Project: {selectedApproval.project?.name} ({selectedApproval.project?.projectCode})
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{selectedApproval.title}</h2>
                  <p className="text-xs text-slate-500 mt-1">{selectedApproval.submissionNotes}</p>
                </div>

                <div>{getStatusBadge(selectedApproval.status)}</div>
              </div>

              {/* 5-Step Workflow Stepper */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Statutory Approval Sequential Lifecycle
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  {/* Step 1: Architect */}
                  <div className="p-3 rounded-xl border bg-emerald-50/50 border-emerald-200 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-800 block">
                      1. Architect Submission
                    </span>
                    <p className="font-bold text-emerald-700">✓ Dossier Sealed</p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      By: {selectedApproval.architectSignOff?.signedBy ? 'Lead Architect' : 'Submitted'}
                    </p>
                  </div>

                  {/* Step 2: Civil Engineer */}
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      selectedApproval.civilSignOff?.signed
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-amber-50/50 border-amber-200'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">
                      2. Civil Validation
                    </span>
                    <p
                      className={`font-bold ${
                        selectedApproval.civilSignOff?.signed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {selectedApproval.civilSignOff?.signed ? '✓ Zoning Cleared' : 'Pending Review'}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Drainage & Site Specs</p>
                  </div>

                  {/* Step 3: Structural Engineer */}
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      selectedApproval.structuralSignOff?.signed
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : 'bg-amber-50/50 border-amber-200'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">
                      3. Structural Clearance
                    </span>
                    <p
                      className={`font-bold ${
                        selectedApproval.structuralSignOff?.signed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {selectedApproval.structuralSignOff?.signed ? '✓ IS 456 Certified' : 'Pending Review'}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Rebar & Seismic Safe</p>
                  </div>

                  {/* Step 4: Approver / Municipal */}
                  <div
                    className={`p-3 rounded-xl border space-y-1 ${
                      selectedApproval.status === 'Approved'
                        ? 'bg-emerald-50/50 border-emerald-200'
                        : selectedApproval.status === 'Changes Requested'
                        ? 'bg-orange-50/50 border-orange-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold text-slate-500 block">
                      4. Authority Decision
                    </span>
                    <p
                      className={`font-bold ${
                        selectedApproval.status === 'Approved'
                          ? 'text-emerald-700'
                          : selectedApproval.status === 'Changes Requested'
                          ? 'text-orange-700'
                          : 'text-slate-600'
                      }`}
                    >
                      {selectedApproval.status === 'Approved'
                        ? '✓ Sanction Granted'
                        : selectedApproval.status === 'Changes Requested'
                        ? 'Changes Requested'
                        : 'Under Examination'}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Town Planning Board</p>
                  </div>
                </div>
              </div>

              {/* Action Controls for Authorized Stakeholders */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 text-xs space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 uppercase tracking-wider flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-1.5 text-bpd-blue" />
                    Authorized Engineering Actions ({user?.role?.replace('_', ' ')})
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono">Authenticated Operator</span>
                </div>

                <textarea
                  rows="2"
                  value={actionComments}
                  onChange={(e) => setActionComments(e.target.value)}
                  placeholder="Enter peer review remarks, statutory caveats, or revision instructions..."
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs"
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {/* Civil Engineer Action Button */}
                  {['ADMIN', 'CIVIL_ENGINEER'].includes(user?.role) && !selectedApproval.civilSignOff?.signed && (
                    <button
                      onClick={() => handleExecuteAction('CIVIL_REVIEW')}
                      disabled={isSubmittingAction}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors shadow-xs"
                    >
                      ✓ Validate Civil Drainage & Master Plan
                    </button>
                  )}

                  {/* Structural Engineer Action Button */}
                  {['ADMIN', 'STRUCTURAL_ENGINEER'].includes(user?.role) && !selectedApproval.structuralSignOff?.signed && (
                    <button
                      onClick={() => handleExecuteAction('STRUCTURAL_REVIEW')}
                      disabled={isSubmittingAction}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors shadow-xs"
                    >
                      ✓ Certify Structural Load Sizing & IS 1893
                    </button>
                  )}

                  {/* Approver Action Buttons */}
                  {['ADMIN', 'APPROVER'].includes(user?.role) && selectedApproval.status !== 'Approved' && (
                    <>
                      <button
                        onClick={() => handleExecuteAction('APPROVER_DECISION', 'Approved')}
                        disabled={isSubmittingAction}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors shadow-xs flex items-center space-x-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Grant Statutory Municipal Sanction</span>
                      </button>

                      <button
                        onClick={() => handleExecuteAction('APPROVER_DECISION', 'Changes Requested')}
                        disabled={isSubmittingAction}
                        className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-colors shadow-xs flex items-center space-x-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>Request Drawing Modifications</span>
                      </button>

                      <button
                        onClick={() => handleExecuteAction('APPROVER_DECISION', 'Rejected')}
                        disabled={isSubmittingAction}
                        className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition-colors shadow-xs"
                      >
                        Reject Submission
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Complete Approval Audit History */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center">
                  <History className="w-3.5 h-3.5 mr-1.5 text-bpd-blue" />
                  Statutory Audit History Log
                </h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs">
                  {(selectedApproval.history || []).map((h, i) => (
                    <div key={i} className="p-3.5 hover:bg-slate-50 flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-slate-800">{h.action}</span>
                          <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.2 rounded font-mono">
                            {h.performedByRole}
                          </span>
                        </div>
                        <p className="text-slate-600">{h.comments || 'Sign-off recorded'}</p>
                        <p className="text-[10px] text-slate-400 font-mono">
                          Performed by: {h.performedByName || 'Authorized Reviewer'}
                        </p>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">
                        {new Date(h.timestamp || Date.now()).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400">
              Select an approval submission to view sign-off dossiers.
            </div>
          )}
        </div>
      </div>

      {/* New Submission Modal */}
      {isNewSubmissionOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 text-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 p-6 space-y-4">
            <h3 className="font-bold text-sm text-slate-900">Submit New Approval Dossier</h3>
            <form onSubmit={handleCreateSubmission} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Target Civil Engineering Project
                </label>
                <select
                  value={newSubData.projectId}
                  onChange={(e) => setNewSubData({ ...newSubData, projectId: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  {projects.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name} ({p.projectCode})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Submission Title
                </label>
                <input
                  type="text"
                  value={newSubData.title}
                  onChange={(e) => setNewSubData({ ...newSubData, title: e.target.value })}
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                  Submission Notes & Compliance Manifest
                </label>
                <textarea
                  rows="3"
                  value={newSubData.submissionNotes}
                  onChange={(e) => setNewSubData({ ...newSubData, submissionNotes: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsNewSubmissionOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-bpd-blue text-white rounded-lg font-semibold shadow-sm"
                >
                  Transmit Dossier
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApprovalManagementPage;
