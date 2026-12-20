import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Users2,
  Building2,
  MessageSquare,
  CheckCircle2,
  Clock,
  Plus,
  Send,
  Calendar,
  User,
  Filter,
  Check,
  ArrowRight,
  X,
  AlertCircle,
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export const CollaborationPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');
  const [comments, setComments] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('kanban'); // 'kanban' | 'discussions'
  const [newComment, setNewComment] = useState('');
  const [commentCategory, setCommentCategory] = useState('General');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);

  // New task form
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'High',
    dueDate: '',
  });

  const { user } = useAuth();

  useEffect(() => {
    const fetchInit = async () => {
      try {
        const [projRes, usersRes] = await Promise.all([api.get('/projects'), api.get('/users')]);
        setProjects(projRes.projects || []);
        setUsers(usersRes.users || []);
        if (!selectedProjectId && projRes.projects?.length > 0) {
          setSelectedProjectId(projRes.projects[0]._id);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchInit();
  }, []);

  const fetchProjectCollaboration = async () => {
    if (!selectedProjectId) return;
    try {
      setLoading(true);
      const [commsRes, tasksRes] = await Promise.all([
        api.get(`/collaboration/comments/${selectedProjectId}`),
        api.get(`/collaboration/tasks/${selectedProjectId}`),
      ]);
      setComments(commsRes.comments || []);
      setTasks(tasksRes.tasks || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectCollaboration();
  }, [selectedProjectId]);

  const handlePostComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await api.post('/collaboration/comments', {
        projectId: selectedProjectId,
        content: newComment.trim(),
        category: commentCategory,
      });
      setNewComment('');
      const res = await api.get(`/collaboration/comments/${selectedProjectId}`);
      setComments(res.comments || []);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/collaboration/tasks', {
        projectId: selectedProjectId,
        ...taskForm,
        assignedTo: taskForm.assignedTo || users[0]?._id,
      });
      setIsTaskModalOpen(false);
      const res = await api.get(`/collaboration/tasks/${selectedProjectId}`);
      setTasks(res.tasks || []);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdateTaskStatus = async (taskId, nextStatus) => {
    try {
      await api.put(`/collaboration/tasks/${taskId}`, { status: nextStatus });
      setTasks((prev) => prev.map((t) => (t._id === taskId ? { ...t, status: nextStatus } : t)));
    } catch (err) {
      alert(err.message);
    }
  };

  const kanbanColumns = ['To Do', 'In Progress', 'In Review', 'Completed'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <Users2 className="w-5 h-5 mr-2 text-bpd-blue" />
            Engineering Team Collaboration & Task Board
          </h1>
          <p className="text-xs text-slate-500">
            Design feedback threads, peer review assignments & technical execution Kanban
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Project selector */}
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

          <button
            onClick={() => setIsTaskModalOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Assign Task</span>
          </button>
        </div>
      </div>

      {/* View Switcher: Kanban vs Discussions */}
      <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200 shadow-bpd-sm text-xs">
        <div className="flex space-x-1">
          <button
            onClick={() => setViewMode('kanban')}
            className={`px-4 py-1.5 rounded-lg font-semibold transition-colors flex items-center space-x-1.5 ${
              viewMode === 'kanban' ? 'bg-bpd-blue text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Task Kanban Board ({tasks.length})</span>
          </button>
          <button
            onClick={() => setViewMode('discussions')}
            className={`px-4 py-1.5 rounded-lg font-semibold transition-colors flex items-center space-x-1.5 ${
              viewMode === 'discussions' ? 'bg-bpd-blue text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Technical Discussions ({comments.length})</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      {viewMode === 'kanban' ? (
        /* KANBAN BOARD */
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {kanbanColumns.map((column) => {
            const columnTasks = tasks.filter((t) => t.status === column);
            return (
              <div key={column} className="bg-slate-100/70 rounded-2xl p-4 border border-slate-200/80 flex flex-col min-h-[500px]">
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-bpd-blue"></span>
                    <span>{column}</span>
                  </span>
                  <span className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded-full font-mono font-bold text-slate-600">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="space-y-3 flex-1 overflow-y-auto">
                  {columnTasks.map((t) => (
                    <div
                      key={t._id}
                      className="bg-white p-4 rounded-xl border border-slate-200 shadow-bpd-sm hover:shadow-bpd-md transition-all text-xs space-y-2 group"
                    >
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-slate-800 leading-snug">{t.title}</h4>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase flex-shrink-0 ml-1 ${
                            t.priority === 'Urgent'
                              ? 'bg-red-100 text-red-700'
                              : t.priority === 'High'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {t.priority}
                        </span>
                      </div>

                      <p className="text-slate-500 text-[11px] leading-relaxed line-clamp-2">
                        {t.description}
                      </p>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                        <span className="flex items-center space-x-1 font-medium text-slate-600 truncate">
                          <User className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{t.assignedTo?.name || 'Engineer'}</span>
                        </span>
                        <span className="flex items-center font-mono">
                          <Calendar className="w-3 h-3 mr-0.5" />
                          {new Date(t.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </div>

                      {/* Move to next stage quick controls */}
                      <div className="pt-1 flex items-center justify-end space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {column !== 'Completed' && (
                          <button
                            onClick={() => {
                              const nextIdx = kanbanColumns.indexOf(column) + 1;
                              handleUpdateTaskStatus(t._id, kanbanColumns[nextIdx]);
                            }}
                            className="px-2 py-0.5 bg-blue-50 hover:bg-bpd-blue hover:text-white text-bpd-blue rounded text-[10px] font-semibold transition-colors"
                          >
                            Advance &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* DISCUSSIONS VIEW */
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Post New Comment Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-bpd-sm space-y-3">
            <h3 className="font-bold text-xs uppercase tracking-wider text-bpd-navy">
              Post Design Query or Engineering Review Comment
            </h3>
            <form onSubmit={handlePostComment} className="space-y-3 text-xs">
              <div className="flex space-x-2">
                <select
                  value={commentCategory}
                  onChange={(e) => setCommentCategory(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-xs text-bpd-navy"
                >
                  <option value="General">General Coordination</option>
                  <option value="Architectural">Architectural Query</option>
                  <option value="Structural">Structural Rebar Discussion</option>
                  <option value="Civil Review">Civil & Zoning Check</option>
                  <option value="Urgent Request">Urgent Request</option>
                </select>

                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Type engineering feedback, code query, or design update..."
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />

                <button
                  type="submit"
                  className="px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white rounded-lg font-semibold text-xs flex items-center space-x-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </form>
          </div>

          {/* Comment Stream */}
          <div className="space-y-3">
            {comments.map((c) => (
              <div key={c._id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-bpd-sm text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-full bg-bpd-navy text-white flex items-center justify-center font-bold text-xs">
                      {c.user?.name?.charAt(0) || 'E'}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{c.user?.name || 'Engineer'}</p>
                      <p className="text-[10px] text-slate-400">{c.user?.title || c.user?.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-bpd-blue border border-blue-100">
                      {c.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {new Date(c.createdAt || Date.now()).toLocaleString()}
                    </span>
                  </div>
                </div>

                <p className="text-slate-700 leading-relaxed text-xs pl-10">
                  {c.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Task Creation Modal */}
      {isTaskModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 text-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-sm text-slate-900">Assign Technical Engineering Task</h3>
              <button onClick={() => setIsTaskModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Task Title</label>
                <input
                  type="text"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                  placeholder="e.g. Verify shear rebar links at Column C-03"
                  required
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-1">Description</label>
                <textarea
                  rows="2"
                  value={taskForm.description}
                  onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Assignee</label>
                  <select
                    value={taskForm.assignedTo}
                    onChange={(e) => setTaskForm({ ...taskForm, assignedTo: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    {users.map((u) => (
                      <option key={u._id} value={u._id}>
                        {u.name} ({u.role?.replace('_', ' ')})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">Priority</label>
                  <select
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsTaskModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-bpd-blue text-white rounded-lg font-semibold shadow-sm"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborationPage;
