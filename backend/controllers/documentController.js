import mongoose from 'mongoose';
import path from 'path';
import Document from '../models/Document.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get all documents for a project
// @route   GET /api/documents/project/:projectId
export const getDocumentsByProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { category, search } = req.query;

    if (mongoose.connection.readyState === 1) {
      const query = { project: projectId };
      if (category && category !== 'All') {
        query.category = category;
      }
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { documentNumber: { $regex: search, $options: 'i' } },
          { fileName: { $regex: search, $options: 'i' } },
        ];
      }
      const documents = await Document.find(query).populate('uploadedBy', 'name role avatar').sort({ createdAt: -1 });
      return res.json({ success: true, count: documents.length, documents });
    }

    const store = getStore('documents');
    const userStore = getStore('users');
    let documents = store.find((d) => String(d.project) === String(projectId));

    if (category && category !== 'All') {
      documents = documents.filter((d) => d.category === category);
    }
    if (search) {
      const q = search.toLowerCase();
      documents = documents.filter(
        (d) =>
          d.title?.toLowerCase().includes(q) ||
          d.documentNumber?.toLowerCase().includes(q) ||
          d.fileName?.toLowerCase().includes(q)
      );
    }

    const populated = documents.map((doc) => {
      const u = userStore.findById(doc.uploadedBy);
      return {
        ...doc,
        uploadedBy: u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar } : null,
      };
    });

    res.json({ success: true, count: populated.length, documents: populated });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload new drawing or document
// @route   POST /api/documents/upload
export const uploadDocument = async (req, res, next) => {
  try {
    const { projectId, title, category, documentNumber, version, revisionNotes, cadScale, cadUnits } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please select an engineering document or drawing file to upload.' });
    }

    const ext = path.extname(req.file.originalname).replace('.', '').toLowerCase();
    const docNum = documentNumber || `BPD-DWG-${Date.now().toString().slice(-4)}`;

    const docData = {
      project: projectId,
      title: title || req.file.originalname,
      documentNumber: docNum,
      category: category || 'Architectural',
      fileType: ext,
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
      version: version || 'v1.0',
      revisionNotes: revisionNotes || 'Initial revision upload',
      status: 'Under Review',
      cadMetadata: {
        scale: cadScale || '1:100',
        layersCount: 22,
        units: cadUnits || 'Millimeters',
        dwgVersion: ext === 'dwg' || ext === 'dxf' ? 'AutoCAD 2024' : 'N/A',
      },
      uploadedBy: req.user?._id,
      history: [
        {
          version: version || 'v1.0',
          filePath: `/uploads/${req.file.filename}`,
          fileName: req.file.originalname,
          uploadedBy: req.user?._id,
          uploadedByName: req.user?.name || 'Engineer',
          uploadedAt: new Date(),
          revisionNotes: revisionNotes || 'Initial issuance',
        },
      ],
    };

    let newDoc;
    if (mongoose.connection.readyState === 1) {
      newDoc = await Document.create(docData);
      await newDoc.populate('uploadedBy', 'name role avatar');

      // Create notification for team
      await Notification.create({
        recipient: req.user?._id, // and team
        sender: req.user?._id,
        title: 'New Drawing Uploaded',
        message: `${req.user?.name || 'An engineer'} uploaded ${docData.documentNumber}: ${docData.title}`,
        type: 'DRAWING_UPLOAD',
        link: '/documents',
      });
    } else {
      const store = getStore('documents');
      newDoc = store.create(docData);
      newDoc.uploadedBy = {
        _id: req.user?._id,
        name: req.user?.name,
        role: req.user?.role,
        avatar: req.user?.avatar,
      };

      const notifStore = getStore('notifications');
      notifStore.create({
        recipient: req.user?._id,
        sender: req.user?._id,
        title: 'New Drawing Uploaded',
        message: `${req.user?.name || 'An engineer'} uploaded ${docData.documentNumber}: ${docData.title}`,
        type: 'DRAWING_UPLOAD',
        link: '/documents',
        isRead: false,
      });
    }

    res.status(201).json({
      success: true,
      document: newDoc,
      message: 'Engineering document uploaded and version cataloged.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update document metadata or add new revision
// @route   PUT /api/documents/:id
export const updateDocument = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, category, status, version, revisionNotes } = req.body;

    let doc;
    if (mongoose.connection.readyState === 1) {
      doc = await Document.findById(id);
      if (!doc) return res.status(404).json({ success: false, message: 'Document not found.' });

      if (title) doc.title = title;
      if (category) doc.category = category;
      if (status) doc.status = status;
      if (version && version !== doc.version) {
        doc.history.push({
          version: doc.version,
          filePath: doc.filePath,
          fileName: doc.fileName,
          uploadedBy: req.user?._id,
          uploadedByName: req.user?.name || 'Engineer',
          uploadedAt: new Date(),
          revisionNotes: revisionNotes || `Upgraded from ${doc.version} to ${version}`,
        });
        doc.version = version;
        doc.revisionNotes = revisionNotes;
      }
      await doc.save();
    } else {
      const store = getStore('documents');
      doc = store.findById(id);
      if (!doc) return res.status(404).json({ success: false, message: 'Document not found.' });

      const updates = { title, category, status };
      if (version && version !== doc.version) {
        const history = doc.history || [];
        history.push({
          version: doc.version,
          filePath: doc.filePath,
          fileName: doc.fileName,
          uploadedBy: req.user?._id,
          uploadedByName: req.user?.name || 'Engineer',
          uploadedAt: new Date().toISOString(),
          revisionNotes: revisionNotes || `Upgraded to ${version}`,
        });
        updates.history = history;
        updates.version = version;
        updates.revisionNotes = revisionNotes;
      }
      doc = store.findByIdAndUpdate(id, updates);
    }

    res.json({
      success: true,
      document: doc,
      message: 'Document record updated successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete document
// @route   DELETE /api/documents/:id
export const deleteDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      await Document.findByIdAndDelete(id);
    } else {
      getStore('documents').findByIdAndDelete(id);
    }

    res.json({ success: true, message: 'Document removed from drawing repository.' });
  } catch (err) {
    next(err);
  }
};
