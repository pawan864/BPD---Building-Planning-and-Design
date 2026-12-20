import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: [
        'PROJECT_ASSIGNMENT',
        'DRAWING_UPLOAD',
        'APPROVAL_REQUEST',
        'DESIGN_FEEDBACK',
        'STATUS_CHANGE',
        'DEADLINE_ALERT',
        'SYSTEM_ALERT',
      ],
      default: 'APPROVAL_REQUEST',
    },
    link: {
      type: String,
      default: '/dashboard',
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    metadata: {
      projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
      approvalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Approval' },
      documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
    },
  },
  {
    timestamps: true,
  }
);

const Notification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
export default Notification;
