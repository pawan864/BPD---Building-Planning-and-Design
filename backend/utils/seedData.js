import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Project from '../models/Project.js';
import ArchitecturalPlan from '../models/ArchitecturalPlan.js';
import StructuralDesign from '../models/StructuralDesign.js';
import Document from '../models/Document.js';
import Approval from '../models/Approval.js';
import Comment from '../models/Comment.js';
import Task from '../models/Task.js';
import Notification from '../models/Notification.js';
import Settings from '../models/Settings.js';
import { getStore } from './localStore.js';

export const initialUsers = [
  {
    _id: '674e11111111111111111111',
    name: 'Er. Vikramaditya Rao',
    email: 'admin@bpd.com',
    role: 'ADMIN',
    title: 'Chief Technical Director & Senior Civil Consultant',
    organization: 'Prism & BPD Engineering Consortium',
    licenseNumber: 'CE-INDIA-DIR-001',
    phone: '+91 98450 11223',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=256&q=80',
  },
  {
    _id: '674e22222222222222222222',
    name: 'Ar. Priya Sundaram',
    email: 'architect@bpd.com',
    role: 'ARCHITECT',
    title: 'Principal Architect & BIM Design Lead',
    organization: 'Sundaram Design Studio / BPD Partner',
    licenseNumber: 'CoA-CA-2012-44192',
    phone: '+91 98200 45678',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80',
  },
  {
    _id: '674e33333333333333333333',
    name: 'Er. Aman Verma',
    email: 'civil@bpd.com',
    role: 'CIVIL_ENGINEER',
    title: 'Senior Civil Infrastructure & Site QA Engineer',
    organization: 'BPD Engineering & Project Management',
    licenseNumber: 'ICE-MTech-88391',
    phone: '+91 97110 33445',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&q=80',
  },
  {
    _id: '674e44444444444444444444',
    name: 'Er. Rajesh Sharma',
    email: 'structural@bpd.com',
    role: 'STRUCTURAL_ENGINEER',
    title: 'Chartered Structural Engineer (FIE)',
    organization: 'Apex Structural Consultancy Services',
    licenseNumber: 'SE-FIE-IS456-9912',
    phone: '+91 98330 67890',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=256&q=80',
  },
  {
    _id: '674e55555555555555555555',
    name: 'Er. Ananya Deshmukh',
    email: 'approver@bpd.com',
    role: 'APPROVER',
    title: 'Chief Town Planning & Municipal Sanction Officer',
    organization: 'Metropolitan Urban Development Board & Sanctions',
    licenseNumber: 'TP-MUD-OFFICER-410',
    phone: '+91 98190 22334',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80',
  },
  {
    _id: '674e66666666666666666666',
    name: 'Siddharth Malhotra',
    email: 'client@bpd.com',
    role: 'CLIENT',
    title: 'Executive Director',
    organization: 'Apex Realty Holdings Ltd.',
    licenseNumber: 'N/A',
    phone: '+91 99000 88776',
    status: 'ACTIVE',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80',
  },
];

export const initialProjects = [
  {
    _id: '674f10010010010010010001',
    name: 'EcoNexus Commercial Tower',
    projectCode: 'BPD-2025-01',
    clientName: 'Apex Realty Holdings Ltd.',
    buildingType: 'Commercial',
    location: {
      address: 'Plot 42, Outer Ring Road, Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
    },
    plotArea: 4500, // sq.m
    builtUpArea: 12800, // sq.m
    floors: 6,
    description:
      'G+5 state-of-the-art corporate office complex featuring IGBC Platinum sustainable design, post-tensioned beam grid, double skin facade, and rooftop solar array.',
    startDate: '2025-01-15T00:00:00.000Z',
    expectedCompletion: '2026-06-30T00:00:00.000Z',
    status: 'In Design',
    priority: 'Critical',
    estimatedBudget: 85000000,
    progressPercentage: 42,
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    assignedTeam: [
      '674e11111111111111111111',
      '674e22222222222222222222',
      '674e33333333333333333333',
      '674e44444444444444444444',
      '674e55555555555555555555',
      '674e66666666666666666666',
    ],
    createdBy: '674e22222222222222222222',
  },
  {
    _id: '674f10020020020020020002',
    name: 'Skyline Azure Luxury Residences',
    projectCode: 'BPD-2025-02',
    clientName: 'Prestige Azure Developers',
    buildingType: 'Residential',
    location: {
      address: 'Sector 82A, Golf Course Extension',
      city: 'Gurugram',
      state: 'Haryana',
      country: 'India',
    },
    plotArea: 6200,
    builtUpArea: 24500,
    floors: 14,
    description:
      'High-rise seismic-resistant residential twin towers with shear-wall core, cantilevered sky lounges, and rainwater harvesting retention vaults.',
    startDate: '2024-09-01T00:00:00.000Z',
    expectedCompletion: '2026-12-15T00:00:00.000Z',
    status: 'Under Review',
    priority: 'High',
    estimatedBudget: 142000000,
    progressPercentage: 68,
    thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    assignedTeam: [
      '674e11111111111111111111',
      '674e22222222222222222222',
      '674e44444444444444444444',
      '674e55555555555555555555',
    ],
    createdBy: '674e11111111111111111111',
  },
  {
    _id: '674f10030030030030030003',
    name: 'Prism Industrial Logistics Hub',
    projectCode: 'BPD-2025-03',
    clientName: 'Prism Johnson Supply Chain Corp',
    buildingType: 'Industrial',
    location: {
      address: 'Industrial Growth Corridor, Phase IV',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
    },
    plotArea: 18000,
    builtUpArea: 15400,
    floors: 2,
    description:
      'Heavy-duty industrial warehouse with PEB (Pre-Engineered Building) steel portal frames, high floor load capacity (50 kN/m2), and automated truck docking bays.',
    startDate: '2024-06-10T00:00:00.000Z',
    expectedCompletion: '2025-05-30T00:00:00.000Z',
    status: 'Approved',
    priority: 'Medium',
    estimatedBudget: 58000000,
    progressPercentage: 90,
    thumbnail: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    assignedTeam: [
      '674e11111111111111111111',
      '674e33333333333333333333',
      '674e44444444444444444444',
    ],
    createdBy: '674e33333333333333333333',
  },
  {
    _id: '674f10040040040040040004',
    name: 'Harmony Medical Research Center',
    projectCode: 'BPD-2025-04',
    clientName: 'National Health & Wellness Foundation',
    buildingType: 'Healthcare',
    location: {
      address: 'Health City Campus, Road 14',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
    },
    plotArea: 7500,
    builtUpArea: 18900,
    floors: 8,
    description:
      'Specialized 300-bed super-specialty medical facility with lead-lined imaging bunkers, vibration-isolated laboratory slabs, and negative pressure quarantine wards.',
    startDate: '2025-02-01T00:00:00.000Z',
    expectedCompletion: '2027-03-31T00:00:00.000Z',
    status: 'Planning',
    priority: 'Critical',
    estimatedBudget: 195000000,
    progressPercentage: 15,
    thumbnail: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    assignedTeam: [
      '674e11111111111111111111',
      '674e22222222222222222222',
      '674e33333333333333333333',
      '674e44444444444444444444',
    ],
    createdBy: '674e11111111111111111111',
  },
];

export const initialArchitecturalPlans = [
  {
    _id: '674a00100100100100100001',
    project: '674f10010010010010010001',
    floorNumber: 0,
    floorName: 'Ground Floor & Executive Lobby',
    ceilingHeight: 4.2,
    rooms: [
      {
        id: 'room-g01',
        name: 'Grand Atrium & Reception',
        type: 'Lobby',
        x: 2,
        y: 2,
        width: 14,
        length: 10,
        doors: [{ wall: 'south', offset: 5, width: 2.4 }],
        windows: [{ wall: 'north', offset: 3, width: 4.5 }],
        color: '#2563EB',
      },
      {
        id: 'room-g02',
        name: 'Executive Boardroom',
        type: 'Conference',
        x: 18,
        y: 2,
        width: 8,
        length: 6,
        doors: [{ wall: 'west', offset: 2, width: 1.2 }],
        windows: [{ wall: 'north', offset: 2, width: 3.0 }],
        color: '#102A56',
      },
      {
        id: 'room-g03',
        name: 'Open Workspace Pod A',
        type: 'Office',
        x: 2,
        y: 14,
        width: 12,
        length: 8,
        doors: [{ wall: 'east', offset: 3, width: 1.2 }],
        windows: [{ wall: 'south', offset: 2, width: 3.6 }],
        color: '#3B82F6',
      },
      {
        id: 'room-g04',
        name: 'Structural Elevator & Stair Core',
        type: 'Structural Core',
        x: 16,
        y: 10,
        width: 6,
        length: 6,
        doors: [{ wall: 'west', offset: 2, width: 1.5 }],
        windows: [],
        color: '#64748B',
      },
      {
        id: 'room-g05',
        name: 'Restroom & Services Zone',
        type: 'Restroom',
        x: 24,
        y: 10,
        width: 6,
        length: 6,
        doors: [{ wall: 'west', offset: 1.5, width: 0.9 }],
        windows: [{ wall: 'east', offset: 2, width: 1.2 }],
        color: '#0D9488',
      },
      {
        id: 'room-g06',
        name: 'Cafeteria & Lounge',
        type: 'Living',
        x: 16,
        y: 18,
        width: 10,
        length: 6,
        doors: [{ wall: 'north', offset: 3, width: 1.5 }],
        windows: [{ wall: 'south', offset: 2, width: 4.0 }],
        color: '#F59E0B',
      },
    ],
    elevations: {
      north: { height: 24.5, material: 'Structural Glazing Double DGU & Aluminum Fin', notes: 'Maximized natural daylighting index > 82%' },
      south: { height: 24.5, material: 'Terracotta Baguette Louver Screen & AAC', notes: 'Passive solar shade reducing HVAC peak load by 28%' },
      east: { height: 24.5, material: 'High-performance Low-E Glass with Granite Base', notes: 'Acoustic attenuation Rw 44 dB against ring road noise' },
      west: { height: 24.5, material: 'Insulated Spandrel Glass & Concrete Core Wall', notes: 'Protected envelope facing western harsh afternoon sun' },
    },
    specifications: {
      wallThickness: 230,
      internalWallThickness: 115,
      plinthLevel: 0.9,
      fsiAllowed: 3.0,
      fsiConsumed: 2.85,
      carpetArea: 1420,
      builtUpArea: 1780,
      complianceNotes: 'Sanctioned under NBC 2016 Part 4 Life & Fire Safety. Exit corridors width = 2.40 m.',
    },
    version: 'v2.1',
    createdBy: '674e22222222222222222222',
  },
];

export const initialStructuralDesigns = [
  {
    _id: '674s00100100100100100001',
    project: '674f10010010010010010001',
    codeCompliance: {
      concreteStandard: 'IS 456:2000 (Plain & Reinforced Concrete Code of Practice)',
      seismicStandard: 'IS 1893:2016 Part 1 (Earthquake Resistant Design of Structures)',
      ductilityStandard: 'IS 13920:2016 (Ductile Detailing of Reinforced Concrete Structures)',
      windStandard: 'IS 875:2015 Part 3 (Wind Loads on Buildings and Structures)',
    },
    generalSpecifications: {
      characteristicConcrete: 'M35 for Columns / M30 for Beams & Slabs',
      reinforcingSteel: 'Fe 500D Thermo-Mechanically Treated (TMT) Bar',
      soilBearingCapacity: 260, // kN/m2
      seismicZone: 'Zone II (Z = 0.10, Bangalore)',
      importanceFactor: 1.2,
      responseReductionFactor: 5.0, // Special Moment Resisting Frame
      exposureCondition: 'Moderate - Nominal Cover: Footings 50mm, Columns 40mm, Beams 30mm, Slabs 20mm',
    },
    elements: {
      beams: [
        { id: 'B-101', label: 'B-101 (Perimeter)', floor: 'Ground', dimensions: '300 x 600 mm', span: 7.2, concreteGrade: 'M30', topRebar: '3-T25 + 2-T20', bottomRebar: '4-T25', shearStirrups: '2L-T10 @ 125 c/c', status: 'Passed' },
        { id: 'B-102', label: 'B-102 (Core Spine)', floor: 'Ground', dimensions: '350 x 700 mm', span: 8.5, concreteGrade: 'M35', topRebar: '4-T25 + 2-T20', bottomRebar: '5-T25', shearStirrups: '4L-T10 @ 100 c/c', status: 'Passed' },
        { id: 'B-103', label: 'B-103 (Secondary)', floor: 'Ground', dimensions: '230 x 450 mm', span: 5.0, concreteGrade: 'M30', topRebar: '2-T16 + 1-T12', bottomRebar: '3-T16', shearStirrups: '2L-T8 @ 150 c/c', status: 'Passed' },
        { id: 'B-104', label: 'B-104 (Cantilever)', floor: 'Ground', dimensions: '300 x 600 mm', span: 2.5, concreteGrade: 'M30', topRebar: '4-T20', bottomRebar: '2-T16', shearStirrups: '2L-T10 @ 100 c/c', status: 'Passed' },
      ],
      columns: [
        { id: 'C-01', label: 'C-01 (Corner)', locationGrid: 'A-1', dimensions: '500 x 500 mm', height: 4.2, concreteGrade: 'M35', mainRebar: '8-T25 + 4-T20', ties: 'T10 @ 100/175 c/c', axialLoadCap: 3800, demandCapacityRatio: 0.72, status: 'Passed' },
        { id: 'C-02', label: 'C-02 (Central Core)', locationGrid: 'C-3', dimensions: '600 x 600 mm', height: 4.2, concreteGrade: 'M40', mainRebar: '12-T28', ties: 'T10 @ 100 c/c confining', axialLoadCap: 5900, demandCapacityRatio: 0.81, status: 'Passed' },
        { id: 'C-03', label: 'C-03 (Facade Edge)', locationGrid: 'B-1', dimensions: '450 x 600 mm', height: 4.2, concreteGrade: 'M35', mainRebar: '10-T25', ties: 'T10 @ 100/150 c/c', axialLoadCap: 4400, demandCapacityRatio: 0.75, status: 'Passed' },
        { id: 'C-04', label: 'C-04 (Internal)', locationGrid: 'D-2', dimensions: '550 x 550 mm', height: 4.2, concreteGrade: 'M35', mainRebar: '8-T28 + 4-T20', ties: 'T10 @ 100/175 c/c', axialLoadCap: 4750, demandCapacityRatio: 0.79, status: 'Passed' },
      ],
      slabs: [
        { id: 'S-01', label: 'S-01 Typical Office Bay', thickness: 160, type: 'Two-Way Post-Tensioned Flat Plate with Drops', spanRatio: 1.15, reinforcement: 'T10 @ 150 c/c top & bottom mesh + bonded tendons', status: 'Passed' },
        { id: 'S-02', label: 'S-02 Atrium Perimeter Slab', thickness: 200, type: 'Two-Way Heavy Service Slab', spanRatio: 1.30, reinforcement: 'T12 @ 125 c/c both ways', status: 'Passed' },
      ],
      foundations: [
        { id: 'F-01', label: 'F-01 Combined Shear Core Mat', type: 'Raft Foundation with Grade Beams', depth: 2.8, dimensions: '12000 x 9500 x 1200 mm', safeBearingCapacity: 260, settlementExpected: 14.5, status: 'Passed' },
        { id: 'F-02', label: 'F-02 Isolated Column Pad', type: 'Stepped Reinforced Concrete Footing', depth: 2.2, dimensions: '3200 x 3200 x 850 mm', safeBearingCapacity: 260, settlementExpected: 12.0, status: 'Passed' },
      ],
    },
    analysisReports: [
      {
        title: '3D Finite Element Dynamic Seismic Analysis (ETABS v21)',
        tool: 'ETABS 2021 Ultimate / STAAD.Pro V22',
        analysisDate: '2025-01-20T00:00:00.000Z',
        maxDriftRatio: '0.0024 (Permissible limit = 0.0040 per IS 1893 Clause 7.11.1)',
        baseShearVb: '1840 kN (Static) / 1910 kN (Response Spectrum Dynamic)',
        fundamentalTimePeriod: 'Tx = 0.68 s, Ty = 0.62 s',
        summary: 'Mass participation exceeds 94% within first 6 modes. Torsional irregularity ratio = 1.08 (< 1.20 limit). Passed safety checks.',
        fileUrl: '/uploads/ETABS_Seismic_Calculation_Sheet_BPD01.pdf',
      },
    ],
    engineeringReviews: [
      {
        reviewerName: 'Er. Rajesh Sharma, FIE',
        role: 'Chief Structural Consultant',
        remarks: 'Beam-column joint confining shear reinforcement verified per IS 13920:2016 ductile detailing. Concrete mix design certified for M35.',
        status: 'Approved',
        reviewedAt: '2025-01-24T00:00:00.000Z',
      },
    ],
    disclaimer:
      'LEGAL & ENGINEERING MANDATE: All structural drawings, element sizing, rebar specifications, and analytical simulations within this portal must undergo physical stamped verification by a chartered Structural Engineer registered with the state licensing board before site fabrication. Conformance with IS 456, IS 1893, and National Building Code 2016 is mandatory.',
    status: 'Peer Reviewed',
    createdBy: '674e44444444444444444444',
  },
];

export const initialDocuments = [
  {
    _id: '674d00100100100100100001',
    project: '674f10010010010010010001',
    title: 'Architectural Ground Floor Detailed Layout & Dimension Plan',
    documentNumber: 'BPD-DWG-ARCH-001',
    category: 'Architectural',
    fileType: 'pdf',
    fileName: 'BPD_Architectural_Ground_Floor_Plan_v2.pdf',
    filePath: '/uploads/BPD_Architectural_Ground_Floor_Plan_v2.pdf',
    fileSize: 4210000,
    version: 'v2.1',
    revisionNotes: 'Updated reception atrium corridor clearances to meet NBC egress code.',
    status: 'Approved',
    cadMetadata: {
      scale: '1:100',
      layersCount: 24,
      units: 'Millimeters',
      dwgVersion: 'AutoCAD 2024 / BIM IFC',
    },
    uploadedBy: '674e22222222222222222222',
  },
  {
    _id: '674d00200200200200200002',
    project: '674f10010010010010010001',
    title: 'Structural Column Grid & Foundation Reinforcement Schedule',
    documentNumber: 'BPD-DWG-STR-101',
    category: 'Structural',
    fileType: 'pdf',
    fileName: 'BPD_Structural_Column_Reinforcement_v1.pdf',
    filePath: '/uploads/BPD_Structural_Column_Reinforcement_v1.pdf',
    fileSize: 6850000,
    version: 'v1.0',
    revisionNotes: 'Incorporated IS 13920 confining hoops spacing at 100mm c/c.',
    status: 'Approved',
    cadMetadata: {
      scale: '1:50',
      layersCount: 32,
      units: 'Millimeters',
      dwgVersion: 'AutoCAD 2024 / Tekla Structures',
    },
    uploadedBy: '674e44444444444444444444',
  },
  {
    _id: '674d00300300300300300003',
    project: '674f10010010010010010001',
    title: 'Facade Elevation & Curtain Wall Section Detail',
    documentNumber: 'BPD-DWG-ARCH-002',
    category: 'Architectural',
    fileType: 'pdf',
    fileName: 'BPD_North_South_Elevation_Detail.pdf',
    filePath: '/uploads/BPD_North_South_Elevation_Detail.pdf',
    fileSize: 3120000,
    version: 'v1.2',
    revisionNotes: 'Low-E solar reflective coating specs and thermal break joints added.',
    status: 'Under Review',
    cadMetadata: {
      scale: '1:75',
      layersCount: 16,
      units: 'Millimeters',
      dwgVersion: 'AutoCAD 2024',
    },
    uploadedBy: '674e22222222222222222222',
  },
  {
    _id: '674d00400400400400400004',
    project: '674f10010010010010010001',
    title: 'HVAC Ducting & Plumbing Shaft MEP Coordination Model',
    documentNumber: 'BPD-DWG-MEP-301',
    category: 'MEP',
    fileType: 'pdf',
    fileName: 'BPD_MEP_Shaft_Coordination.pdf',
    filePath: '/uploads/BPD_MEP_Shaft_Coordination.pdf',
    fileSize: 5400000,
    version: 'v1.0',
    revisionNotes: 'Clash detection clearance completed with structural beams.',
    status: 'Draft',
    cadMetadata: {
      scale: '1:100',
      layersCount: 28,
      units: 'Millimeters',
      dwgVersion: 'Revit MEP 2024',
    },
    uploadedBy: '674e33333333333333333333',
  },
];

export const initialApprovals = [
  {
    _id: '674c00100100100100100001',
    project: '674f10010010010010010001',
    title: 'Phase 1 Core Architectural & Structural Sanction Dossier',
    submissionCode: 'APP-BPD-2025-081',
    currentStage: 'Civil Validation',
    status: 'Under Review',
    submissionNotes:
      'Full architectural set (Plans, Elevations, Sections) and structural framing analysis submitted for town planning statutory clearance.',
    architectSignOff: {
      signed: true,
      signedBy: '674e22222222222222222222',
      signedAt: '2025-01-18T10:00:00.000Z',
      comments: 'All setback clearances (6m rear, 9m front) align with local zonal master plan.',
    },
    civilSignOff: {
      signed: true,
      signedBy: '674e33333333333333333333',
      signedAt: '2025-01-20T14:30:00.000Z',
      comments: 'Stormwater retention drain volume calculated and verified. Plinth levels validated against road crown.',
    },
    structuralSignOff: {
      signed: true,
      signedBy: '674e44444444444444444444',
      signedAt: '2025-01-22T16:00:00.000Z',
      comments: 'Soil bearing test reports (SBC 260 kN/m2) and raft thickness (1.2m) certified under IS 456.',
    },
    approverSignOff: {
      signed: false,
      signedBy: '674e55555555555555555555',
      decision: null,
      comments: 'Final verification in progress. Fire NOC integration document being cross-checked.',
    },
    documents: ['674d00100100100100100001', '674d00200200200200200002'],
    history: [
      {
        action: 'Submitted',
        performedByName: 'Ar. Priya Sundaram',
        performedByRole: 'ARCHITECT',
        comments: 'Initial submission of complete building planning dossier.',
        timestamp: '2025-01-18T10:00:00.000Z',
      },
      {
        action: 'Civil Verified',
        performedByName: 'Er. Aman Verma',
        performedByRole: 'CIVIL_ENGINEER',
        comments: 'Civil drainage and site gradient checks cleared.',
        timestamp: '2025-01-20T14:30:00.000Z',
      },
      {
        action: 'Structural Cleared',
        performedByName: 'Er. Rajesh Sharma',
        performedByRole: 'STRUCTURAL_ENGINEER',
        comments: 'Structural stability calculations per IS 1893 passed peer review.',
        timestamp: '2025-01-22T16:00:00.000Z',
      },
      {
        action: 'Under Review',
        performedByName: 'Er. Ananya Deshmukh',
        performedByRole: 'APPROVER',
        comments: 'Statutory municipal review initiated.',
        timestamp: '2025-01-23T09:15:00.000Z',
      },
    ],
    submittedBy: '674e22222222222222222222',
  },
];

export const initialComments = [
  {
    _id: '674m00100100100100100001',
    project: '674f10010010010010010001',
    user: '674e44444444444444444444',
    content:
      'Beam B-102 above the central conference hall has an 8.5m span. We have specified 4-T25 high-tensile bottom steel and 350x700mm section to restrict deflection under live load to span/350.',
    category: 'Structural',
  },
  {
    _id: '674m00200200200200200002',
    project: '674f10010010010010010001',
    user: '674e22222222222222222222',
    content:
      'Thanks Rajesh. We have coordinated the false ceiling drop with the 700mm beam depth. Clear headroom remains at 3.10 meters, fully complying with luxury corporate standards.',
    category: 'Architectural',
  },
  {
    _id: '674m00300300300300300003',
    project: '674f10010010010010010001',
    user: '674e33333333333333333333',
    content:
      'Site geotechnical survey boreholes #3 and #4 hit hard granitic rock strata at 3.2m depth. Excavation slope stability plan is prepared.',
    category: 'Civil Review',
  },
];

export const initialTasks = [
  {
    _id: '674t00100100100100100001',
    project: '674f10010010010010010001',
    title: 'Finalize Floor 2 Typical Structural Slab Rebar Details',
    description: 'Detail the two-way drop panels and punch shear rebar links around columns C-02 and C-03.',
    assignedTo: '674e44444444444444444444',
    assignedBy: '674e11111111111111111111',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2025-02-15T00:00:00.000Z',
  },
  {
    _id: '674t00200200200200200002',
    project: '674f10010010010010010001',
    title: 'Generate 3D Architectural Walkthrough Snapshot Sets',
    description: 'Render high-resolution perspective snapshots for the client presentation and portal viewer.',
    assignedTo: '674e22222222222222222222',
    assignedBy: '674e11111111111111111111',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '2025-02-18T00:00:00.000Z',
  },
  {
    _id: '674t00300300300300300003',
    project: '674f10010010010010010001',
    title: 'Municipal Fire NOC Coordination Package',
    description: 'Prepare exit corridor widths, fire tender pathway turning radii, and wet riser layouts.',
    assignedTo: '674e33333333333333333333',
    assignedBy: '674e55555555555555555555',
    priority: 'Urgent',
    status: 'In Review',
    dueDate: '2025-02-10T00:00:00.000Z',
  },
];

export const initialNotifications = [
  {
    _id: '674n00100100100100100001',
    recipient: '674e55555555555555555555',
    sender: '674e22222222222222222222',
    title: 'Approval Request Awaiting Action',
    message: 'Phase 1 Core Architectural & Structural Sanction Dossier has been forwarded for statutory review.',
    type: 'APPROVAL_REQUEST',
    link: '/approvals',
    isRead: false,
  },
  {
    _id: '674n00200200200200200002',
    recipient: '674e44444444444444444444',
    sender: '674e22222222222222222222',
    title: 'New Drawing Uploaded',
    message: 'Ar. Priya uploaded BPD-DWG-ARCH-002: Facade Elevation & Curtain Wall Section Detail v1.2.',
    type: 'DRAWING_UPLOAD',
    link: '/documents',
    isRead: false,
  },
  {
    _id: '674n00300300300300300003',
    recipient: '674e66666666666666666666',
    sender: '674e11111111111111111111',
    title: 'Project Milestone Achieved',
    message: 'EcoNexus Commercial Tower design phase reached 42% progress. Structural calculations approved.',
    type: 'STATUS_CHANGE',
    link: '/projects/674f10010010010010010001',
    isRead: true,
  },
];

export const initialSettings = {
  _id: '674000000000000000000001',
  organizationName: 'BPD Engineering & Construction Consortium',
  portalTagline: 'Plan Better. Design Smarter. Build a Sustainable Future.',
  measurementUnit: 'Metric (m, mm, sq.m)',
  drawingCodePrefix: 'BPD-DWG',
  requireMultiLevelApproval: true,
  defaultDesignCode: 'IS 456:2000 & NBC 2016',
  contactEmail: 'engineering@bpd-portal.com',
  enableAutoNotifications: true,
};

export const seedDatabase = async () => {
  const isMongoConnected = mongoose.connection.readyState === 1;
  const salt = await bcrypt.genSalt(10);
  const defaultPasswordHash = await bcrypt.hash('password123', salt);

  if (isMongoConnected) {
    console.log('[Seed]: Populating MongoDB collections...');
    try {
      const userCount = await User.countDocuments();
      if (userCount === 0) {
        const usersToInsert = initialUsers.map((u) => ({
          ...u,
          password: defaultPasswordHash,
        }));
        await User.insertMany(usersToInsert);
        console.log('[Seed]: Inserted initial users into MongoDB.');
      }

      const projectCount = await Project.countDocuments();
      if (projectCount === 0) {
        await Project.insertMany(initialProjects);
        await ArchitecturalPlan.insertMany(initialArchitecturalPlans);
        await StructuralDesign.insertMany(initialStructuralDesigns);
        await Document.insertMany(initialDocuments);
        await Approval.insertMany(initialApprovals);
        await Comment.insertMany(initialComments);
        await Task.insertMany(initialTasks);
        await Notification.insertMany(initialNotifications);
        await Settings.create(initialSettings);
        console.log('[Seed]: MongoDB populated with full engineering suite data.');
      }
    } catch (err) {
      console.warn('[Seed Error]: Could not seed MongoDB directly:', err.message);
    }
  }

  // Also ensure local JSON store is primed so offline/disconnected mode runs identically!
  const userStore = getStore('users');
  if (userStore.read().length === 0) {
    userStore.write(
      initialUsers.map((u) => ({
        ...u,
        password: defaultPasswordHash,
      }))
    );
  }

  const projectStore = getStore('projects');
  if (projectStore.read().length === 0) {
    projectStore.write(initialProjects);
  }

  const archStore = getStore('architecturalPlans');
  if (archStore.read().length === 0) {
    archStore.write(initialArchitecturalPlans);
  }

  const structStore = getStore('structuralDesigns');
  if (structStore.read().length === 0) {
    structStore.write(initialStructuralDesigns);
  }

  const docStore = getStore('documents');
  if (docStore.read().length === 0) {
    docStore.write(initialDocuments);
  }

  const approvalStore = getStore('approvals');
  if (approvalStore.read().length === 0) {
    approvalStore.write(initialApprovals);
  }

  const commentStore = getStore('comments');
  if (commentStore.read().length === 0) {
    commentStore.write(initialComments);
  }

  const taskStore = getStore('tasks');
  if (taskStore.read().length === 0) {
    taskStore.write(initialTasks);
  }

  const notifStore = getStore('notifications');
  if (notifStore.read().length === 0) {
    notifStore.write(initialNotifications);
  }

  const settingsStore = getStore('settings');
  if (settingsStore.read().length === 0) {
    settingsStore.write([initialSettings]);
  }

  console.log('[Seed]: Resilient data store primed and ready.');
};
