import mongoose from 'mongoose';
import Approval from '../models/Approval.js';
import Notification from '../models/Notification.js';
import Project from '../models/Project.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get all approvals with filters
// @route   GET /api/approvals
export const getApprovals = async (req, res, next) => {
  try {
    const { projectId, status, stage } = req.query;

    if (mongoose.connection.readyState === 1) {
      const query = {};
      if (projectId) query.project = projectId;
      if (status && status !== 'All') query.status = status;
      if (stage && stage !== 'All') query.currentStage = stage;

      const approvals = await Approval.find(query)
        .populate('project', 'name projectCode clientName')
        .populate('submittedBy', 'name role avatar')
        .populate('documents', 'title documentNumber fileType fileName')
        .sort({ updatedAt: -1 });

      return res.json({ success: true, count: approvals.length, approvals });
    }

    const store = getStore('approvals');
    const projectStore = getStore('projects');
    const userStore = getStore('users');
    const docStore = getStore('documents');

    let approvals = store.read();
    if (projectId) approvals = approvals.filter((a) => String(a.project) === String(projectId));
    if (status && status !== 'All') approvals = approvals.filter((a) => a.status === status);
    if (stage && stage !== 'All') approvals = approvals.filter((a) => a.currentStage === stage);

    const populated = approvals.map((app) => {
      const p = projectStore.findById(app.project);
      const u = userStore.findById(app.submittedBy);
      const docs = (app.documents || []).map((dId) => docStore.findById(dId)).filter(Boolean);

      return {
        ...app,
        project: p ? { _id: p._id, name: p.name, projectCode: p.projectCode, clientName: p.clientName } : null,
        submittedBy: u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar } : null,
        documents: docs,
      };
    });

    res.json({ success: true, count: populated.length, approvals: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new approval submission
// @route   POST /api/approvals
export const createApproval = async (req, res, next) => {
  try {
    const { projectId, title, submissionNotes, documents } = req.body;

    const count = mongoose.connection.readyState === 1 ? await Approval.countDocuments() : getStore('approvals').read().length;
    const submissionCode = `APP-BPD-2025-${String(count + 82).padStart(3, '0')}`;

    const approvalData = {
      project: projectId,
      title: title || 'Architectural & Structural Submission Dossier',
      submissionCode,
      currentStage: 'Civil Validation',
      status: 'Submitted',
      submissionNotes: submissionNotes || 'Official building design submission submitted for engineering and municipal review.',
      architectSignOff: {
        signed: true,
        signedBy: req.user?._id,
        signedAt: new Date(),
        comments: 'Architectural compliance verified and drawings uploaded.',
      },
      documents: documents || [],
      history: [
        {
          action: 'Submitted',
          performedByName: req.user?.name || 'Architect',
          performedByRole: req.user?.role || 'ARCHITECT',
          comments: submissionNotes || 'Submission initialized by lead architect.',
          timestamp: new Date(),
        },
      ],
      submittedBy: req.user?._id,
    };

    let newApproval;
    if (mongoose.connection.readyState === 1) {
      newApproval = await Approval.create(approvalData);
      await newApproval.populate('project', 'name projectCode');

      // Update project status to 'Under Review'
      await Project.findByIdAndUpdate(projectId, { status: 'Under Review' });

      // Notify Civil & Structural Engineers and Approvers
      await Notification.create({
        recipient: req.user?._id,
        sender: req.user?._id,
        title: 'New Design Submission Forwarded',
        message: `${submissionCode}: ${approvalData.title} is now awaiting Civil and Structural verification.`,
        type: 'APPROVAL_REQUEST',
        link: '/approvals',
      });
    } else {
      const store = getStore('approvals');
      newApproval = store.create(approvalData);
      getStore('projects').findByIdAndUpdate(projectId, { status: 'Under Review' });

      getStore('notifications').create({
        recipient: req.user?._id,
        sender: req.user?._id,
        title: 'New Design Submission Forwarded',
        message: `${submissionCode}: ${approvalData.title} is now awaiting Civil and Structural verification.`,
        type: 'APPROVAL_REQUEST',
        link: '/approvals',
        isRead: false,
      });
    }

    res.status(201).json({
      success: true,
      approval: newApproval,
      message: 'Design submission dossier submitted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Process approval workflow step (Civil review, Structural clearance, Approver decision)
// @route   PUT /api/approvals/:id/action
export const processApprovalAction = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { actionType, comments, decision } = req.body;
    // actionType: 'CIVIL_REVIEW', 'STRUCTURAL_REVIEW', 'APPROVER_DECISION'

    let approval;
    if (mongoose.connection.readyState === 1) {
      approval = await Approval.findById(id);
    } else {
      approval = getStore('approvals').findById(id);
    }

    if (!approval) {
      return res.status(404).json({ success: false, message: 'Approval submission not found.' });
    }

    const historyItem = {
      performedByName: req.user?.name || 'Reviewer',
      performedByRole: req.user?.role || 'ENGINEER',
      comments: comments || '',
      timestamp: new Date(),
    };

    if (actionType === 'CIVIL_REVIEW') {
      approval.civilSignOff = {
        signed: true,
        signedBy: req.user?._id,
        signedAt: new Date(),
        comments: comments || 'Civil specifications, site drainage, and zoning parameters cleared.',
      };
      approval.currentStage = 'Structural Review';
      approval.status = 'Under Review';
      historyItem.action = 'Civil Verified';
    } else if (actionType === 'STRUCTURAL_REVIEW') {
      approval.structuralSignOff = {
        signed: true,
        signedBy: req.user?._id,
        signedAt: new Date(),
        comments: comments || 'Structural load calculations, rebar sizing, and IS 1893 seismic compliance approved.',
      };
      approval.currentStage = 'Authority Approval';
      approval.status = 'Under Review';
      historyItem.action = 'Structural Cleared';
    } else if (actionType === 'APPROVER_DECISION') {
      approval.approverSignOff = {
        signed: true,
        signedBy: req.user?._id,
        signedAt: new Date(),
        decision: decision || 'Approved', // Approved, Rejected, Changes Requested
        comments: comments || '',
      };
      if (decision === 'Approved') {
        approval.status = 'Approved';
        approval.currentStage = 'Final Clearance';
        historyItem.action = 'Approved';

        // Update Project status to Approved
        if (mongoose.connection.readyState === 1) {
          await Project.findByIdAndUpdate(approval.project, { status: 'Approved', progressPercentage: 85 });
        } else {
          getStore('projects').findByIdAndUpdate(approval.project, { status: 'Approved', progressPercentage: 85 });
        }
      } else if (decision === 'Changes Requested') {
        approval.status = 'Changes Requested';
        approval.currentStage = 'Architectural Design';
        historyItem.action = 'Changes Requested';
      } else {
        approval.status = 'Rejected';
        historyItem.action = 'Rejected';
      }
    }

    approval.history = approval.history || [];
    approval.history.push(historyItem);

    if (mongoose.connection.readyState === 1) {
      await approval.save();

      // Create notification for team
      await Notification.create({
        recipient: approval.submittedBy || req.user?._id,
        sender: req.user?._id,
        title: `Approval Status: ${approval.status}`,
        message: `${approval.submissionCode} status changed to '${approval.status}'. Decision notes: ${comments || 'No remarks'}`,
        type: 'STATUS_CHANGE',
        link: '/approvals',
      });
    } else {
      getStore('approvals').findByIdAndUpdate(id, approval);
      getStore('notifications').create({
        recipient: approval.submittedBy || req.user?._id,
        sender: req.user?._id,
        title: `Approval Status: ${approval.status}`,
        message: `${approval.submissionCode} status changed to '${approval.status}'. Decision notes: ${comments || 'No remarks'}`,
        type: 'STATUS_CHANGE',
        link: '/approvals',
        isRead: false,
      });
    }

    res.json({
      success: true,
      approval,
      message: `Approval stage successfully updated to '${approval.status}'.`,
    });
  } catch (err) {
    next(err);
  }
};
