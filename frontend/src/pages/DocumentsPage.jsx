import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  FileSpreadsheet,
  Building2,
  UploadCloud,
  Search,
  Filter,
  Eye,
  Download,
  Trash2,
  History,
  Layers,
  FileText,
  Calendar,
  User,
} from 'lucide-react';
import api from '../services/api';
import DocumentViewerModal from '../components/documents/DocumentViewerModal';
import DocumentUploader from '../components/documents/DocumentUploader';
import { useAuth } from '../context/AuthContext';

export const DocumentsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(searchParams.get('project') || '');
  const [documents, setDocuments] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  const { user } = useAuth();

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

  const fetchDocuments = async () => {
    if (!selectedProjectId) return;
    try {
      setLoading(true);
      const params = {};
      if (categoryFilter !== 'All') params.category = categoryFilter;
      if (searchQuery) params.search = searchQuery;

      const res = await api.get(`/documents/project/${selectedProjectId}`, { params });
      setDocuments(res.documents || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, [selectedProjectId, categoryFilter, searchQuery]);

  const handleDeleteDoc = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this drawing file from the repository?')) {
      try {
        await api.delete(`/documents/${id}`);
        fetchDocuments();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-bpd-navy flex items-center">
            <FileSpreadsheet className="w-5 h-5 mr-2 text-bpd-blue" />
            Drawing & BIM Document Management Center
          </h1>
          <p className="text-xs text-slate-500">
            AutoCAD DWG, DXF, IFC models, structural schedules & regulatory approval PDFs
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
            onClick={() => setIsUploaderOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Upload Drawing</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-bpd-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by drawing title, code, DWG filename..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-slate-400 font-semibold text-[11px]">Discipline:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 text-xs text-slate-700"
          >
            <option value="All">All Disciplines</option>
            <option value="Architectural">Architectural Plans</option>
            <option value="Structural">Structural Details</option>
            <option value="MEP">MEP & Building Services</option>
            <option value="Approval & Regulatory">Approval & Regulatory</option>
            <option value="Analysis Report">Analysis Calculations</option>
            <option value="Site Photographs">Site Photographs</option>
          </select>
        </div>
      </div>

      {/* Drawing Repository Table */}
      {loading ? (
        <div className="h-64 bg-white rounded-2xl animate-pulse"></div>
      ) : documents.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 space-y-3">
          <FileSpreadsheet className="w-12 h-12 mx-auto text-slate-300" />
          <h3 className="font-bold text-base text-slate-700">No Drawings Found</h3>
          <p className="text-xs">Upload new architectural or structural drawings to this repository.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-bpd-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="p-4">Drawing Code</th>
                <th className="p-4">Title & Specifications</th>
                <th className="p-4">Discipline</th>
                <th className="p-4">Format</th>
                <th className="p-4">Revision</th>
                <th className="p-4">Scale</th>
                <th className="p-4">Author</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <tr
                  key={doc._id}
                  onClick={() => setSelectedDoc(doc)}
                  className="hover:bg-slate-50/80 cursor-pointer transition-colors"
                >
                  <td className="p-4 font-mono font-bold text-bpd-blue">{doc.documentNumber}</td>
                  <td className="p-4">
                    <p className="font-bold text-slate-900">{doc.title}</p>
                    <p className="text-[11px] text-slate-400 truncate max-w-xs">{doc.fileName}</p>
                  </td>
                  <td className="p-4 text-slate-700">{doc.category}</td>
                  <td className="p-4">
                    <span className="font-mono text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {doc.fileType?.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-slate-800">{doc.version}</td>
                  <td className="p-4 font-mono text-slate-600">{doc.cadMetadata?.scale || '1:100'}</td>
                  <td className="p-4 text-slate-600">{doc.uploadedBy?.name || 'Lead Architect'}</td>
                  <td className="p-4">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        doc.status === 'Approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {doc.status}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => setSelectedDoc(doc)}
                      className="p-1.5 text-bpd-blue hover:bg-blue-50 rounded"
                      title="Preview"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <a
                      href={doc.filePath?.startsWith('http') ? doc.filePath : `http://localhost:5000${doc.filePath}`}
                      download={doc.fileName}
                      className="p-1.5 text-slate-500 hover:bg-slate-100 rounded inline-block"
                      title="Download"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                    {user?.role === 'ADMIN' && (
                      <button
                        onClick={(e) => handleDeleteDoc(doc._id, e)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modals */}
      {selectedDoc && (
        <DocumentViewerModal document={selectedDoc} onClose={() => setSelectedDoc(null)} />
      )}
      {isUploaderOpen && (
        <DocumentUploader
          projectId={selectedProjectId}
          onUploadSuccess={() => {
            setIsUploaderOpen(false);
            fetchDocuments();
          }}
          onClose={() => setIsUploaderOpen(false)}
        />
      )}
    </div>
  );
};

export default DocumentsPage;
