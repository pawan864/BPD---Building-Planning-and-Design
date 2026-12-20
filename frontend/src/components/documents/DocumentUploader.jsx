import React, { useState } from 'react';
import { UploadCloud, X, File, AlertCircle, Check } from 'lucide-react';
import api from '../../services/api';

export const DocumentUploader = ({ projectId, onUploadSuccess, onClose }) => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Architectural');
  const [documentNumber, setDocumentNumber] = useState('');
  const [version, setVersion] = useState('v1.0');
  const [revisionNotes, setRevisionNotes] = useState('');
  const [cadScale, setCadScale] = useState('1:100');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      if (!title) {
        setTitle(selected.name.replace(/\.[^/.]+$/, ''));
      }
      if (!documentNumber) {
        setDocumentNumber(`BPD-DWG-${category.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a drawing or document file to upload.');
      return;
    }

    try {
      setIsUploading(true);
      setError('');

      const formData = new FormData();
      formData.append('file', file);
      formData.append('projectId', projectId);
      formData.append('title', title);
      formData.append('category', category);
      formData.append('documentNumber', documentNumber);
      formData.append('version', version);
      formData.append('revisionNotes', revisionNotes);
      formData.append('cadScale', cadScale);

      const res = await api.post('/documents/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (onUploadSuccess) onUploadSuccess(res.document);
      if (onClose) onClose();
    } catch (err) {
      setError(err.message || 'File upload failed. Ensure format is PDF, DWG, DXF, PNG, or JPG.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-bpd-navy text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-bpd-blue rounded-lg">
              <UploadCloud className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Upload Engineering Drawing / CAD</h3>
              <p className="text-xs text-slate-300">Cataloged in MongoDB Drawing Repository</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center space-x-2 text-red-700">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Drag & drop upload area */}
          <div className="border-2 border-dashed border-slate-300 hover:border-bpd-blue rounded-xl p-6 text-center bg-slate-50 hover:bg-blue-50/30 transition-all cursor-pointer relative">
            <input
              type="file"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              accept=".pdf,.dwg,.dxf,.png,.jpg,.jpeg,.ifc"
            />
            <UploadCloud className="w-10 h-10 text-bpd-blue mx-auto mb-2 opacity-80" />
            <p className="font-semibold text-slate-800 text-sm">
              {file ? file.name : 'Click or drag drawing file here'}
            </p>
            <p className="text-slate-400 text-[11px] mt-1">
              Supports PDF, DWG, DXF, PNG, JPG, IFC (up to 25 MB)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Document Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ground Floor Column Layout"
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-bpd-blue"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Discipline Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-bpd-blue"
              >
                <option value="Architectural">Architectural</option>
                <option value="Structural">Structural</option>
                <option value="MEP">MEP (Mechanical/Elec/Plumb)</option>
                <option value="Approval & Regulatory">Approval & Regulatory</option>
                <option value="Analysis Report">Structural Analysis Report</option>
                <option value="Site Photographs">Site Photographs</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Drawing Number
              </label>
              <input
                type="text"
                value={documentNumber}
                onChange={(e) => setDocumentNumber(e.target.value)}
                placeholder="BPD-DWG-101"
                required
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                Revision Version
              </label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="v1.0"
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                CAD Scale
              </label>
              <select
                value={cadScale}
                onChange={(e) => setCadScale(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg"
              >
                <option value="1:50">1:50 Detail</option>
                <option value="1:100">1:100 Plan</option>
                <option value="1:200">1:200 Site Plan</option>
                <option value="1:20">1:20 Section</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Revision Notes & Engineering Remarks
            </label>
            <textarea
              rows="2"
              value={revisionNotes}
              onChange={(e) => setRevisionNotes(e.target.value)}
              placeholder="e.g. Columns C-02 reinforcement altered per IS 13920 seismic detailing"
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-1 focus:ring-bpd-blue"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isUploading}
              className="px-5 py-2 bg-bpd-blue hover:bg-bpd-blue-hover disabled:bg-slate-300 text-white rounded-lg font-semibold transition-colors shadow-sm flex items-center space-x-1.5"
            >
              {isUploading ? <span>Uploading & Validating...</span> : <span>Confirm Upload</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DocumentUploader;
