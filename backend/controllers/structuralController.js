import mongoose from 'mongoose';
import StructuralDesign from '../models/StructuralDesign.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get structural design data for a project
// @route   GET /api/structural/project/:projectId
export const getStructuralDesignByProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (mongoose.connection.readyState === 1) {
      let design = await StructuralDesign.findOne({ project: projectId }).populate('engineeringReviews.reviewer', 'name role avatar');
      if (!design) {
        design = await StructuralDesign.create({
          project: projectId,
          createdBy: req.user?._id,
        });
      }
      return res.json({ success: true, design });
    }

    const store = getStore('structuralDesigns');
    let design = store.findOne({ project: projectId });

    if (!design) {
      design = store.create({
        project: projectId,
        createdBy: req.user?._id,
      });
    }

    res.json({ success: true, design });
  } catch (err) {
    next(err);
  }
};

// @desc    Update structural design data (elements, codes, specs)
// @route   PUT /api/structural/project/:projectId
export const updateStructuralDesign = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const updates = req.body;

    let design;
    if (mongoose.connection.readyState === 1) {
      design = await StructuralDesign.findOneAndUpdate({ project: projectId }, updates, { new: true, upsert: true });
    } else {
      const store = getStore('structuralDesigns');
      const existing = store.findOne({ project: projectId });
      if (existing) {
        design = store.findByIdAndUpdate(existing._id, updates);
      } else {
        design = store.create({ project: projectId, ...updates });
      }
    }

    res.json({
      success: true,
      design,
      message: 'Structural engineering design parameters saved successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add structural analysis report
// @route   POST /api/structural/project/:projectId/analysis
export const addAnalysisReport = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { title, tool, maxDriftRatio, baseShearVb, fundamentalTimePeriod, summary, fileUrl } = req.body;

    const report = {
      title,
      tool: tool || 'ETABS 2024 / STAAD.Pro V22',
      analysisDate: new Date(),
      maxDriftRatio: maxDriftRatio || '0.0025 (Limit 0.004)',
      baseShearVb: baseShearVb || '1650 kN',
      fundamentalTimePeriod: fundamentalTimePeriod || '0.71 s',
      summary,
      fileUrl: fileUrl || '',
    };

    let design;
    if (mongoose.connection.readyState === 1) {
      design = await StructuralDesign.findOneAndUpdate(
        { project: projectId },
        { $push: { analysisReports: report } },
        { new: true, upsert: true }
      );
    } else {
      const store = getStore('structuralDesigns');
      const existing = store.findOne({ project: projectId });
      if (existing) {
        const reports = existing.analysisReports || [];
        reports.unshift(report);
        design = store.findByIdAndUpdate(existing._id, { analysisReports: reports });
      }
    }

    res.json({
      success: true,
      design,
      message: 'Structural simulation analysis report appended.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Add engineering peer review sign-off
// @route   POST /api/structural/project/:projectId/review
export const addEngineeringReview = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { remarks, status, reviewerName, role } = req.body;

    const review = {
      reviewer: req.user?._id,
      reviewerName: reviewerName || req.user?.name || 'Er. Rajesh Sharma, FIE',
      role: role || req.user?.title || 'Chartered Structural Consultant',
      remarks,
      status: status || 'Approved',
      reviewedAt: new Date(),
    };

    let design;
    if (mongoose.connection.readyState === 1) {
      design = await StructuralDesign.findOneAndUpdate(
        { project: projectId },
        { $push: { engineeringReviews: review } },
        { new: true, upsert: true }
      );
    } else {
      const store = getStore('structuralDesigns');
      const existing = store.findOne({ project: projectId });
      if (existing) {
        const reviews = existing.engineeringReviews || [];
        reviews.unshift(review);
        design = store.findByIdAndUpdate(existing._id, { engineeringReviews: reviews });
      }
    }

    res.json({
      success: true,
      design,
      message: 'Engineering review remark & stamp recorded.',
    });
  } catch (err) {
    next(err);
  }
};
