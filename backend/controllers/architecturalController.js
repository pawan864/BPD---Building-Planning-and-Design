import mongoose from 'mongoose';
import ArchitecturalPlan from '../models/ArchitecturalPlan.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get all floor plans for a project
// @route   GET /api/architectural/project/:projectId
export const getPlansByProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    if (mongoose.connection.readyState === 1) {
      let plans = await ArchitecturalPlan.find({ project: projectId }).sort({ floorNumber: 1 });
      if (plans.length === 0) {
        // Return default plan if none exists yet
        const defaultPlan = await ArchitecturalPlan.create({
          project: projectId,
          floorNumber: 0,
          floorName: 'Ground Floor Plan',
          ceilingHeight: 3.6,
          rooms: [
            { id: 'r1', name: 'Main Lobby & Reception', type: 'Lobby', x: 2, y: 2, width: 12, length: 8, doors: [{ wall: 'south', offset: 4, width: 2.0 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#2563EB' },
            { id: 'r2', name: 'Executive Conference Room', type: 'Conference', x: 16, y: 2, width: 8, length: 6, doors: [{ wall: 'west', offset: 2, width: 1.2 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#102A56' },
            { id: 'r3', name: 'Open Office Suite', type: 'Office', x: 2, y: 12, width: 14, length: 8, doors: [{ wall: 'east', offset: 3, width: 1.2 }], windows: [{ wall: 'south', offset: 3, width: 4.0 }], color: '#3B82F6' },
          ],
        });
        plans = [defaultPlan];
      }
      return res.json({ success: true, plans });
    }

    const store = getStore('architecturalPlans');
    let plans = store.find({ project: projectId });

    if (plans.length === 0) {
      const defaultPlan = store.create({
        project: projectId,
        floorNumber: 0,
        floorName: 'Ground Floor Plan',
        ceilingHeight: 3.6,
        rooms: [
          { id: 'r1', name: 'Main Lobby & Reception', type: 'Lobby', x: 2, y: 2, width: 12, length: 8, doors: [{ wall: 'south', offset: 4, width: 2.0 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#2563EB' },
          { id: 'r2', name: 'Executive Conference Room', type: 'Conference', x: 16, y: 2, width: 8, length: 6, doors: [{ wall: 'west', offset: 2, width: 1.2 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#102A56' },
          { id: 'r3', name: 'Open Office Suite', type: 'Office', x: 2, y: 12, width: 14, length: 8, doors: [{ wall: 'east', offset: 3, width: 1.2 }], windows: [{ wall: 'south', offset: 3, width: 4.0 }], color: '#3B82F6' },
        ],
      });
      plans = [defaultPlan];
    }

    res.json({ success: true, plans });
  } catch (err) {
    next(err);
  }
};

// @desc    Create or update a floor plan
// @route   POST /api/architectural/plan
export const savePlan = async (req, res, next) => {
  try {
    const { _id, project, floorNumber, floorName, ceilingHeight, rooms, elevations, specifications, version } = req.body;

    let plan;
    if (mongoose.connection.readyState === 1) {
      if (_id) {
        plan = await ArchitecturalPlan.findByIdAndUpdate(
          _id,
          { project, floorNumber, floorName, ceilingHeight, rooms, elevations, specifications, version },
          { new: true, upsert: true }
        );
      } else {
        plan = await ArchitecturalPlan.create({
          project,
          floorNumber: floorNumber || 0,
          floorName: floorName || `Floor ${floorNumber} Plan`,
          ceilingHeight: ceilingHeight || 3.3,
          rooms: rooms || [],
          elevations,
          specifications,
          version: version || 'v1.0',
          createdBy: req.user?._id,
        });
      }
    } else {
      const store = getStore('architecturalPlans');
      if (_id) {
        plan = store.findByIdAndUpdate(_id, { project, floorNumber, floorName, ceilingHeight, rooms, elevations, specifications, version });
      } else {
        plan = store.create({
          project,
          floorNumber: floorNumber || 0,
          floorName: floorName || `Floor ${floorNumber} Plan`,
          ceilingHeight: ceilingHeight || 3.3,
          rooms: rooms || [],
          elevations,
          specifications,
          version: version || 'v1.0',
          createdBy: req.user?._id,
        });
      }
    }

    res.json({
      success: true,
      plan,
      message: 'Architectural floor plan saved successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete a floor plan
// @route   DELETE /api/architectural/plan/:id
export const deletePlan = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      await ArchitecturalPlan.findByIdAndDelete(id);
    } else {
      getStore('architecturalPlans').findByIdAndDelete(id);
    }

    res.json({ success: true, message: 'Floor plan deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
