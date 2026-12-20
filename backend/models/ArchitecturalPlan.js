import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  type: {
    type: String,
    enum: [
      'Living',
      'Bedroom',
      'Office',
      'Kitchen',
      'Restroom',
      'Structural Core',
      'Lobby',
      'Conference',
      'Staircase',
      'Balcony',
      'Utility',
      'Corridor',
    ],
    default: 'Office',
  },
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  width: { type: Number, required: true, default: 6 }, // meters
  length: { type: Number, required: true, default: 5 }, // meters
  doors: [
    {
      wall: { type: String, enum: ['north', 'south', 'east', 'west'], default: 'south' },
      offset: { type: Number, default: 2 },
      width: { type: Number, default: 1.0 },
    },
  ],
  windows: [
    {
      wall: { type: String, enum: ['north', 'south', 'east', 'west'], default: 'north' },
      offset: { type: Number, default: 1.5 },
      width: { type: Number, default: 1.8 },
    },
  ],
  color: { type: String, default: '#3B82F6' },
});

const architecturalPlanSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    floorNumber: {
      type: Number,
      required: true,
      default: 0,
    },
    floorName: {
      type: String,
      default: 'Ground Floor Plan',
    },
    ceilingHeight: {
      type: Number,
      default: 3.3, // meters
    },
    rooms: [roomSchema],
    elevations: {
      north: { height: { type: Number, default: 14.5 }, material: { type: String, default: 'Curtain Wall Glass & AAC Panel' }, notes: { type: String, default: 'Double-glazed solar reflective glass with louvers' } },
      south: { height: { type: Number, default: 14.5 }, material: { type: String, default: 'Exposed Concrete & Aluminum Composite' }, notes: { type: String, default: 'High acoustic damping & horizontal sunshades' } },
      east: { height: { type: Number, default: 14.5 }, material: { type: String, default: 'Granite Cladding & Structural Glazing' }, notes: { type: String, default: 'Morning solar gain control with low-E coating' } },
      west: { height: { type: Number, default: 14.5 }, material: { type: String, default: 'Thermal Insulated Cavity Masonry' }, notes: { type: String, default: 'Minimal openings to reduce afternoon heat load' } },
    },
    specifications: {
      wallThickness: { type: Number, default: 230 }, // mm
      internalWallThickness: { type: Number, default: 115 }, // mm
      plinthLevel: { type: Number, default: 0.6 }, // m
      fsiAllowed: { type: Number, default: 2.5 },
      fsiConsumed: { type: Number, default: 2.15 },
      carpetArea: { type: Number, default: 1120 }, // sq.m
      builtUpArea: { type: Number, default: 1350 }, // sq.m
      complianceNotes: { type: String, default: 'Conforms to NBC 2016 Part 3 Development Control Rules and Fire Safety Standards.' },
    },
    version: {
      type: String,
      default: 'v1.0',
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

const ArchitecturalPlan = mongoose.models.ArchitecturalPlan || mongoose.model('ArchitecturalPlan', architecturalPlanSchema);
export default ArchitecturalPlan;
