import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
    },
    projectCode: {
      type: String,
      unique: true,
      trim: true,
    },
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    buildingType: {
      type: String,
      enum: ['Commercial', 'Residential', 'Industrial', 'Institutional', 'Mixed-Use', 'Healthcare', 'Infrastructure'],
      default: 'Commercial',
    },
    location: {
      address: { type: String, default: 'Plot 42, Tech Vista Park' },
      city: { type: String, default: 'Bangalore' },
      state: { type: String, default: 'Karnataka' },
      country: { type: String, default: 'India' },
    },
    plotArea: {
      type: Number, // in sq.m
      required: [true, 'Plot area is required'],
      default: 2500,
    },
    builtUpArea: {
      type: Number, // in sq.m
      required: [true, 'Built-up area is required'],
      default: 4800,
    },
    floors: {
      type: Number,
      required: [true, 'Number of floors is required'],
      default: 4,
    },
    description: {
      type: String,
      default: 'Comprehensive sustainable multi-story commercial hub incorporating eco-friendly structural design and advanced thermal envelope.',
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    expectedCompletion: {
      type: Date,
      default: () => new Date(Date.now() + 180 * 24 * 60 * 60 * 1000), // +6 months
    },
    status: {
      type: String,
      enum: ['Planning', 'In Design', 'Under Review', 'Approved', 'Completed'],
      default: 'Planning',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'High',
    },
    estimatedBudget: {
      type: Number,
      default: 45000000, // INR or equivalent
    },
    progressPercentage: {
      type: Number,
      default: 25,
      min: 0,
      max: 100,
    },
    thumbnail: {
      type: String,
      default: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    },
    assignedTeam: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export default Project;
