import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    documentNumber: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ['Architectural', 'Structural', 'MEP', 'Approval & Regulatory', 'Site Photographs', 'Analysis Report'],
      default: 'Architectural',
    },
    fileType: {
      type: String,
      default: 'pdf',
    },
    fileName: {
      type: String,
      required: true,
    },
    filePath: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number, // in bytes
      default: 1048576,
    },
    version: {
      type: String,
      default: 'v1.0',
    },
    revisionNotes: {
      type: String,
      default: 'Initial issuance for technical review',
    },
    status: {
      type: String,
      enum: ['Draft', 'Under Review', 'Approved', 'Superseded'],
      default: 'Under Review',
    },
    cadMetadata: {
      scale: { type: String, default: '1:100' },
      layersCount: { type: Number, default: 18 },
      units: { type: String, default: 'Millimeters' },
      dwgVersion: { type: String, default: 'AutoCAD 2024' },
    },
    history: [
      {
        version: String,
        filePath: String,
        fileName: String,
        uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        uploadedByName: String,
        uploadedAt: { type: Date, default: Date.now },
        revisionNotes: String,
      },
    ],
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const Document = mongoose.models.Document || mongoose.model('Document', documentSchema);
export default Document;
