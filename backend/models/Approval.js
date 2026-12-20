import mongoose from 'mongoose';

const approvalHistorySchema = new mongoose.Schema({
  action: {
    type: String,
    enum: ['Submitted', 'Civil Verified', 'Structural Cleared', 'Under Review', 'Changes Requested', 'Approved', 'Rejected'],
    required: true,
  },
  performedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  performedByName: {
    type: String,
  },
  performedByRole: {
    type: String,
  },
  comments: {
    type: String,
    default: '',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const approvalSchema = new mongoose.Schema(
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
    submissionCode: {
      type: String,
      required: true,
      unique: true,
    },
    currentStage: {
      type: String,
      enum: [
        'Architectural Design',
        'Civil Validation',
        'Structural Review',
        'Authority Approval',
        'Final Clearance',
      ],
      default: 'Civil Validation',
    },
    status: {
      type: String,
      enum: ['Draft', 'Submitted', 'Under Review', 'Changes Requested', 'Approved', 'Rejected'],
      default: 'Submitted',
    },
    submissionNotes: {
      type: String,
      default: 'Complete set of architectural elevations and structural column-grid drawings submitted for statutory clearance.',
    },
    architectSignOff: {
      signed: { type: Boolean, default: true },
      signedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      signedAt: { type: Date, default: Date.now },
      comments: { type: String, default: 'Architectural compliance verified as per master plan.' },
    },
    civilSignOff: {
      signed: { type: Boolean, default: false },
      signedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      signedAt: Date,
      comments: String,
    },
    structuralSignOff: {
      signed: { type: Boolean, default: false },
      signedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      signedAt: Date,
      comments: String,
    },
    approverSignOff: {
      signed: { type: Boolean, default: false },
      signedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      signedAt: Date,
      decision: { type: String, enum: ['Approved', 'Rejected', 'Changes Requested'] },
      comments: String,
    },
    documents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Document',
      },
    ],
    history: [approvalHistorySchema],
    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const Approval = mongoose.models.Approval || mongoose.model('Approval', approvalSchema);
export default Approval;
