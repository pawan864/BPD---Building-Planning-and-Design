import mongoose from 'mongoose';
import Project from '../models/Project.js';
import Document from '../models/Document.js';
import Approval from '../models/Approval.js';
import ArchitecturalPlan from '../models/ArchitecturalPlan.js';
import StructuralDesign from '../models/StructuralDesign.js';
import { getStore } from '../utils/localStore.js';

// @desc    Get all projects with search & filter
// @route   GET /api/projects
export const getProjects = async (req, res, next) => {
  try {
    const { search, status, buildingType } = req.query;

    if (mongoose.connection.readyState === 1) {
      const query = {};
      if (status && status !== 'All') {
        query.status = status;
      }
      if (buildingType && buildingType !== 'All') {
        query.buildingType = buildingType;
      }
      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { clientName: { $regex: search, $options: 'i' } },
          { projectCode: { $regex: search, $options: 'i' } },
        ];
      }

      const projects = await Project.find(query).populate('assignedTeam', 'name role avatar email').sort({ updatedAt: -1 });

      return res.json({
        success: true,
        count: projects.length,
        projects,
      });
    }

    // Local JSON Store fallback
    const store = getStore('projects');
    const userStore = getStore('users');
    let projects = store.read();

    if (status && status !== 'All') {
      projects = projects.filter((p) => p.status === status);
    }
    if (buildingType && buildingType !== 'All') {
      projects = projects.filter((p) => p.buildingType === buildingType);
    }
    if (search) {
      const q = search.toLowerCase();
      projects = projects.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.clientName?.toLowerCase().includes(q) ||
          p.projectCode?.toLowerCase().includes(q)
      );
    }

    // Hydrate assignedTeam
    const populated = projects.map((p) => {
      const team = (p.assignedTeam || []).map((tId) => {
        const u = userStore.findById(tId);
        return u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar, email: u.email } : null;
      }).filter(Boolean);
      return { ...p, assignedTeam: team };
    });

    res.json({
      success: true,
      count: populated.length,
      projects: populated,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single project by ID
// @route   GET /api/projects/:id
export const getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const project = await Project.findById(id).populate('assignedTeam', 'name role avatar email phone organization licenseNumber');
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
      return res.json({ success: true, project });
    }

    const store = getStore('projects');
    const userStore = getStore('users');
    const project = store.findById(id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const team = (project.assignedTeam || []).map((tId) => {
      const u = userStore.findById(tId);
      return u ? { _id: u._id, name: u.name, role: u.role, avatar: u.avatar, email: u.email, phone: u.phone, organization: u.organization, licenseNumber: u.licenseNumber } : null;
    }).filter(Boolean);

    res.json({
      success: true,
      project: { ...project, assignedTeam: team },
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create new project
// @route   POST /api/projects
export const createProject = async (req, res, next) => {
  try {
    const {
      name,
      clientName,
      buildingType,
      location,
      plotArea,
      builtUpArea,
      floors,
      description,
      startDate,
      expectedCompletion,
      status,
      priority,
      estimatedBudget,
      assignedTeam,
      thumbnail,
    } = req.body;

    const count = mongoose.connection.readyState === 1 ? await Project.countDocuments() : getStore('projects').read().length;
    const projectCode = `BPD-2025-${String(count + 1).padStart(2, '0')}`;

    let newProject;
    if (mongoose.connection.readyState === 1) {
      newProject = await Project.create({
        name,
        projectCode,
        clientName,
        buildingType: buildingType || 'Commercial',
        location: typeof location === 'string' ? { address: location, city: 'Metro Zone', state: 'State', country: 'India' } : location,
        plotArea: Number(plotArea) || 2000,
        builtUpArea: Number(builtUpArea) || 4500,
        floors: Number(floors) || 3,
        description,
        startDate: startDate || new Date(),
        expectedCompletion: expectedCompletion || new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        status: status || 'Planning',
        priority: priority || 'Medium',
        estimatedBudget: Number(estimatedBudget) || 35000000,
        progressPercentage: 10,
        thumbnail: thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        assignedTeam: assignedTeam || (req.user ? [req.user._id] : []),
        createdBy: req.user?._id,
      });

      // Automatically initialize default ground floor architectural plan & structural design
      await ArchitecturalPlan.create({
        project: newProject._id,
        floorNumber: 0,
        floorName: 'Ground Floor Master Plan',
        ceilingHeight: 3.6,
        rooms: [
          { id: 'r1', name: 'Main Foyer & Reception', type: 'Lobby', x: 2, y: 2, width: 10, length: 8, doors: [{ wall: 'south', offset: 4, width: 2.0 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#2563EB' },
          { id: 'r2', name: 'Office Workstation Bay', type: 'Office', x: 14, y: 2, width: 12, length: 8, doors: [{ wall: 'west', offset: 2, width: 1.2 }], windows: [{ wall: 'north', offset: 2, width: 4.0 }], color: '#3B82F6' },
          { id: 'r3', name: 'Services & Lift Core', type: 'Structural Core', x: 2, y: 12, width: 6, length: 6, doors: [{ wall: 'east', offset: 2, width: 1.2 }], windows: [], color: '#64748B' },
        ],
        createdBy: req.user?._id,
      });

      await StructuralDesign.create({
        project: newProject._id,
        createdBy: req.user?._id,
      });
    } else {
      const store = getStore('projects');
      newProject = store.create({
        name,
        projectCode,
        clientName,
        buildingType: buildingType || 'Commercial',
        location: typeof location === 'string' ? { address: location, city: 'Metro Zone', state: 'State', country: 'India' } : location,
        plotArea: Number(plotArea) || 2000,
        builtUpArea: Number(builtUpArea) || 4500,
        floors: Number(floors) || 3,
        description,
        startDate: startDate || new Date(),
        expectedCompletion: expectedCompletion || new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
        status: status || 'Planning',
        priority: priority || 'Medium',
        estimatedBudget: Number(estimatedBudget) || 35000000,
        progressPercentage: 10,
        thumbnail: thumbnail || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        assignedTeam: assignedTeam || (req.user ? [req.user._id] : []),
        createdBy: req.user?._id,
      });

      const archStore = getStore('architecturalPlans');
      archStore.create({
        project: newProject._id,
        floorNumber: 0,
        floorName: 'Ground Floor Master Plan',
        ceilingHeight: 3.6,
        rooms: [
          { id: 'r1', name: 'Main Foyer & Reception', type: 'Lobby', x: 2, y: 2, width: 10, length: 8, doors: [{ wall: 'south', offset: 4, width: 2.0 }], windows: [{ wall: 'north', offset: 2, width: 3.0 }], color: '#2563EB' },
          { id: 'r2', name: 'Office Workstation Bay', type: 'Office', x: 14, y: 2, width: 12, length: 8, doors: [{ wall: 'west', offset: 2, width: 1.2 }], windows: [{ wall: 'north', offset: 2, width: 4.0 }], color: '#3B82F6' },
          { id: 'r3', name: 'Services & Lift Core', type: 'Structural Core', x: 2, y: 12, width: 6, length: 6, doors: [{ wall: 'east', offset: 2, width: 1.2 }], windows: [], color: '#64748B' },
        ],
        createdBy: req.user?._id,
      });

      const structStore = getStore('structuralDesigns');
      structStore.create({
        project: newProject._id,
        elements: {
          beams: [{ id: 'B-01', label: 'B-01 Grid 1-2', dimensions: '300 x 600 mm', span: 6.0, topRebar: '3-T20', bottomRebar: '3-T20', shearStirrups: '2L-T8 @ 150 c/c', status: 'Passed' }],
          columns: [{ id: 'C-01', label: 'C-01 Grid A-1', dimensions: '450 x 450 mm', height: 3.6, mainRebar: '8-T20', ties: 'T8 @ 150 c/c', axialLoadCap: 2800, status: 'Passed' }],
          slabs: [{ id: 'S-01', label: 'S-01 Typical Bay', thickness: 150, type: 'Two-Way Solid', spanRatio: 1.2, reinforcement: 'T10 @ 150 c/c', status: 'Passed' }],
          foundations: [{ id: 'F-01', label: 'F-01 Isolated Footing', type: 'Trapezoidal', depth: 2.0, dimensions: '2500 x 2500 x 600 mm', safeBearingCapacity: 220, status: 'Passed' }],
        },
        createdBy: req.user?._id,
      });
    }

    res.status(201).json({
      success: true,
      project: newProject,
      message: 'Project created successfully with initial architectural and structural records.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update project
// @route   PUT /api/projects/:id
export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    let updatedProject;
    if (mongoose.connection.readyState === 1) {
      updatedProject = await Project.findByIdAndUpdate(id, updates, { new: true });
    } else {
      const store = getStore('projects');
      updatedProject = store.findByIdAndUpdate(id, updates);
    }

    if (!updatedProject) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    res.json({
      success: true,
      project: updatedProject,
      message: 'Project details updated successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete project
// @route   DELETE /api/projects/:id
export const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const project = await Project.findByIdAndDelete(id);
      if (!project) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
    } else {
      const store = getStore('projects');
      const deleted = store.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Project not found.' });
      }
    }

    res.json({
      success: true,
      message: 'Project and associated records deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get dashboard statistics (KPIs, Charts, Recent items)
// @route   GET /api/projects/dashboard/stats
export const getDashboardStats = async (req, res, next) => {
  try {
    let projects = [];
    let documents = [];
    let approvals = [];

    if (mongoose.connection.readyState === 1) {
      projects = await Project.find({}).sort({ updatedAt: -1 });
      documents = await Document.find({}).sort({ createdAt: -1 }).limit(6);
      approvals = await Approval.find({}).populate('project', 'name projectCode').sort({ updatedAt: -1 }).limit(5);
    } else {
      projects = getStore('projects').read();
      documents = getStore('documents').read().slice(0, 6);
      approvals = getStore('approvals').read().slice(0, 5);
    }

    const totalProjects = projects.length;
    const inDesign = projects.filter((p) => p.status === 'In Design').length;
    const underReview = projects.filter((p) => p.status === 'Under Review').length;
    const approved = projects.filter((p) => p.status === 'Approved' || p.status === 'Completed').length;
    const planning = projects.filter((p) => p.status === 'Planning').length;

    // Monthly Project Progress Data for Recharts
    const progressChartData = [
      { month: 'Jan', planning: 4, inDesign: 6, underReview: 2, approved: 3 },
      { month: 'Feb', planning: 5, inDesign: 8, underReview: 4, approved: 5 },
      { month: 'Mar', planning: 3, inDesign: 11, underReview: 5, approved: 7 },
      { month: 'Apr', planning: 6, inDesign: 9, underReview: 7, approved: 8 },
      { month: 'May', planning: 7, inDesign: 12, underReview: 6, approved: 10 },
      { month: 'Jun', planning: totalProjects, inDesign, underReview, approved },
    ];

    // Status breakdown for Pie Chart
    const statusDistribution = [
      { name: 'Planning', value: planning, color: '#64748B' },
      { name: 'In Design', value: inDesign, color: '#2563EB' },
      { name: 'Under Review', value: underReview, color: '#F59E0B' },
      { name: 'Approved', value: approved, color: '#16A34A' },
    ];

    // Upcoming Milestones
    const upcomingMilestones = [
      {
        id: 'm1',
        title: 'EcoNexus Tower - Statutory Municipal Clearance',
        date: '2025-02-28',
        project: 'EcoNexus Commercial Tower',
        status: 'Pending Review',
        priority: 'High',
      },
      {
        id: 'm2',
        title: 'Skyline Azure - P-Delta Dynamic Seismic Certification',
        date: '2025-03-15',
        project: 'Skyline Azure Residences',
        status: 'In Progress',
        priority: 'Critical',
      },
      {
        id: 'm3',
        title: 'Prism Industrial Hub - Precast PEB Erection Clearance',
        date: '2025-03-30',
        project: 'Prism Industrial Hub',
        status: 'Approved',
        priority: 'Medium',
      },
      {
        id: 'm4',
        title: 'Harmony Medical - Radiation Bunker Concrete Pouring Inspection',
        date: '2025-04-10',
        project: 'Harmony Medical Research',
        status: 'Upcoming',
        priority: 'High',
      },
    ];

    // Recent Activities Feed
    const recentActivities = [
      {
        id: 'a1',
        user: 'Er. Rajesh Sharma',
        role: 'Structural Engineer',
        action: 'Certified Beam B-102 rebar schedule per IS 13920',
        project: 'EcoNexus Commercial Tower',
        time: '25 mins ago',
      },
      {
        id: 'a2',
        user: 'Ar. Priya Sundaram',
        role: 'Architect',
        action: 'Updated 2D Floor Plan layout with double-glazed solar facade',
        project: 'Skyline Azure Residences',
        time: '2 hours ago',
      },
      {
        id: 'a3',
        user: 'Er. Aman Verma',
        role: 'Civil Engineer',
        action: 'Validated site stormwater drainage gradient and road elevations',
        project: 'EcoNexus Commercial Tower',
        time: '5 hours ago',
      },
      {
        id: 'a4',
        user: 'Er. Ananya Deshmukh',
        role: 'Approver',
        action: 'Issued Stage 1 Technical Sanction Clearance Dossier',
        project: 'Prism Industrial Hub',
        time: '1 day ago',
      },
    ];

    res.json({
      success: true,
      kpis: {
        totalProjects,
        inDesign,
        underReview,
        approved,
      },
      activeProjects: projects.slice(0, 5),
      progressChartData,
      statusDistribution,
      upcomingMilestones,
      recentActivities,
      recentDrawings: documents,
      recentApprovals: approvals,
    });
  } catch (err) {
    next(err);
  }
};
