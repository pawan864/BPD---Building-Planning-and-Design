import React from 'react';
import { X, Download, FileText, Calendar, User, Layers, History, ShieldCheck } from 'lucide-react';

export const DocumentViewerModal = ({ document, onClose }) => {
  if (!document) return null;

  const isImage = ['png', 'jpg', 'jpeg'].includes(document.fileType?.toLowerCase());
  const isPdf = document.fileType?.toLowerCase() === 'pdf';
  const isCad = ['dwg', 'dxf', 'ifc'].includes(document.fileType?.toLowerCase());

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-bpd-navy text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-bpd-blue rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-sm text-white">{document.title}</h3>
                <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-mono font-bold">
                  {document.version || 'v1.0'}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-mono">{document.documentNumber}</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={document.filePath?.startsWith('http') ? document.filePath : `http://localhost:5000${document.filePath}`}
              download={document.fileName}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-bpd-blue hover:bg-bpd-blue-hover text-white text-xs font-semibold rounded-lg transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body: Preview + Metadata */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Main Visual Preview Area */}
          <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 min-h-[300px] flex items-center justify-center p-4">
            {isImage ? (
              <img
                src={document.filePath?.startsWith('http') ? document.filePath : `http://localhost:5000${document.filePath}`}
                alt={document.title}
                className="max-h-[450px] w-auto object-contain rounded-lg"
              />
            ) : isPdf ? (
              <div className="w-full text-center py-8">
                <iframe
                  src={document.filePath?.startsWith('http') ? document.filePath : `http://localhost:5000${document.filePath}`}
                  title={document.title}
                  className="w-full h-[400px] rounded-lg border border-slate-700 bg-white"
                />
              </div>
            ) : isCad ? (
              <div className="text-center p-8 text-slate-300 space-y-3">
                <div className="w-16 h-16 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto border border-blue-500/30">
                  <Layers className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-base text-white">AutoCAD / BIM CAD Vector Container</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Binary CAD drawing file [{document.cadMetadata?.dwgVersion || 'AutoCAD DWG/DXF'}]. Download the verified file to open in AutoCAD, Revit, or Tekla Structures.
                </p>
              </div>
            ) : (
              <div className="text-center p-8 text-slate-400">
                <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-xs font-semibold">Standard Engineering Document Container</p>
              </div>
            )}
          </div>

          {/* Technical Metadata Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Category</span>
              <p className="font-bold text-slate-800 mt-0.5">{document.category}</p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">File Size</span>
              <p className="font-bold text-slate-800 mt-0.5 font-mono">
                {Math.round(((document.fileSize || 1048576) / (1024 * 1024)) * 100) / 100} MB
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">CAD Scale & Units</span>
              <p className="font-bold text-slate-800 mt-0.5 font-mono">
                {document.cadMetadata?.scale || '1:100'} ({document.cadMetadata?.units || 'mm'})
              </p>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Author & Review</span>
              <p className="font-bold text-slate-800 mt-0.5 flex items-center">
                <User className="w-3.5 h-3.5 mr-1 text-slate-400" />
                {document.uploadedBy?.name || 'Lead Engineer'}
              </p>
            </div>
          </div>

          {/* Revision Notes */}
          <div className="bg-blue-50/50 p-3.5 rounded-xl border border-blue-100 text-xs">
            <span className="text-[10px] uppercase font-bold text-bpd-blue block mb-1">
              Revision {document.version} Issuance Notes
            </span>
            <p className="text-slate-700 leading-relaxed font-medium">
              {document.revisionNotes || 'Standard revision submission validated for technical compliance.'}
            </p>
          </div>

          {/* Revision History Log */}
          {document.history && document.history.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2 flex items-center">
                <History className="w-3.5 h-3.5 mr-1.5 text-bpd-blue" />
                Drawing Revision History
              </h4>
              <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-xs">
                {document.history.map((rev, i) => (
                  <div key={i} className="p-3 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center space-x-3">
                      <span className="font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded text-[10px]">
                        {rev.version}
                      </span>
                      <span className="text-slate-700 font-medium">{rev.revisionNotes}</span>
                    </div>
                    <span className="text-slate-400 text-[11px]">
                      {new Date(rev.uploadedAt || Date.now()).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentViewerModal;
