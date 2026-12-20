import mongoose from 'mongoose';

const beamSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true }, // e.g., "B-101"
  floor: { type: String, default: 'Ground' },
  dimensions: { type: String, default: '300 x 600 mm' },
  span: { type: Number, default: 6.2 }, // meters
  concreteGrade: { type: String, default: 'M30' },
  topRebar: { type: String, default: '3-T20 + 2-T16' },
  bottomRebar: { type: String, default: '4-T20' },
  shearStirrups: { type: String, default: '2L-T8 @ 150 c/c' },
  status: { type: String, enum: ['Passed', 'Warning', 'Redesign Required'], default: 'Passed' },
});

const columnSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true }, // e.g., "C-01"
  locationGrid: { type: String, default: 'A-1' },
  dimensions: { type: String, default: '450 x 450 mm' },
  height: { type: Number, default: 3.6 }, // meters
  concreteGrade: { type: String, default: 'M35' },
  mainRebar: { type: String, default: '8-T25' },
  ties: { type: String, default: 'T10 @ 100/200 c/c' },
  axialLoadCap: { type: Number, default: 2850 }, // kN
  demandCapacityRatio: { type: Number, default: 0.78 },
  status: { type: String, enum: ['Passed', 'Warning', 'Redesign Required'], default: 'Passed' },
});

const slabSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true }, // e.g., "S-01"
  thickness: { type: Number, default: 150 }, // mm
  type: { type: String, default: 'Two-Way Solid Slab' },
  spanRatio: { type: Number, default: 1.25 },
  reinforcement: { type: String, default: 'T10 @ 150 c/c both ways' },
  status: { type: String, enum: ['Passed', 'Warning', 'Redesign Required'], default: 'Passed' },
});

const foundationSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true }, // e.g., "F-01"
  type: { type: String, default: 'Isolated Trapezoidal Footing' },
  depth: { type: Number, default: 2.2 }, // meters below NGL
  dimensions: { type: String, default: '2800 x 2800 x 750 mm' },
  safeBearingCapacity: { type: Number, default: 220 }, // kN/m2
  settlementExpected: { type: Number, default: 18 }, // mm
  status: { type: String, enum: ['Passed', 'Warning', 'Redesign Required'], default: 'Passed' },
});

const structuralDesignSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    codeCompliance: {
      concreteStandard: { type: String, default: 'IS 456:2000 (Plain & Reinforced Concrete)' },
      seismicStandard: { type: String, default: 'IS 1893:2016 Part 1 (Earthquake Resistant)' },
      ductilityStandard: { type: String, default: 'IS 13920:2016 (Ductile Detailing)' },
      windStandard: { type: String, default: 'IS 875:2015 Part 3 (Wind Loads)' },
    },
    generalSpecifications: {
      characteristicConcrete: { type: String, default: 'M30 / M35 Structural' },
      reinforcingSteel: { type: String, default: 'Fe 500D TMT High Yield' },
      soilBearingCapacity: { type: Number, default: 220 }, // kN/m2
      seismicZone: { type: String, default: 'Zone III (Z = 0.16)' },
      importanceFactor: { type: Number, default: 1.2 },
      responseReductionFactor: { type: Number, default: 5.0 }, // SMRF
      exposureCondition: { type: String, default: 'Moderate (Min cover 30mm)' },
    },
    elements: {
      beams: [beamSchema],
      columns: [columnSchema],
      slabs: [slabSchema],
      foundations: [foundationSchema],
    },
    analysisReports: [
      {
        title: { type: String, required: true },
        tool: { type: String, default: 'STAAD.Pro / ETABS v21' },
        analysisDate: { type: Date, default: Date.now },
        maxDriftRatio: { type: String, default: '0.0028 (Limit: 0.004)' },
        baseShearVb: { type: String, default: '1420 kN' },
        fundamentalTimePeriod: { type: String, default: '0.64 s' },
        summary: { type: String, default: 'P-Delta and Response Spectrum Analysis verify structural stability and dynamic margins.' },
        fileUrl: { type: String, default: '' },
      },
    ],
    engineeringReviews: [
      {
        reviewer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        reviewerName: { type: String, default: 'Er. Rajesh Sharma, FIE' },
        role: { type: String, default: 'Senior Structural Engineer' },
        remarks: { type: String, default: 'Shear reinforcement at beam-column junctions verified according to IS 13920. OK for execution.' },
        status: { type: String, enum: ['Approved', 'Clarification Needed', 'Pending'], default: 'Approved' },
        reviewedAt: { type: Date, default: Date.now },
      },
    ],
    disclaimer: {
      type: String,
      default:
        'LEGAL & ENGINEERING DISCLAIMER: All structural drawings, element sizing, and design parameters generated or tracked within this portal are for coordination and preliminary review. Structural execution requires qualified registered Structural Engineer (SE) validation, physical site soil testing verification, and rigorous compliance with applicable local building bylaws and statutory standards.',
    },
    status: {
      type: String,
      enum: ['Draft', 'Calculations Complete', 'Peer Reviewed', 'Certified for Construction'],
      default: 'Peer Reviewed',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const StructuralDesign = mongoose.models.StructuralDesign || mongoose.model('StructuralDesign', structuralDesignSchema);
export default StructuralDesign;
