import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    organizationName: {
      type: String,
      default: 'BPD Engineering & Construction Consortium Ltd.',
    },
    organizationLogo: {
      type: String,
      default: '',
    },
    portalTagline: {
      type: String,
      default: 'Plan Better. Design Smarter. Build a Sustainable Future.',
    },
    measurementUnit: {
      type: String,
      enum: ['Metric (m, mm, sq.m)', 'Imperial (ft, in, sq.ft)'],
      default: 'Metric (m, mm, sq.m)',
    },
    drawingCodePrefix: {
      type: String,
      default: 'BPD-DWG',
    },
    requireMultiLevelApproval: {
      type: Boolean,
      default: true,
    },
    defaultDesignCode: {
      type: String,
      default: 'IS 456:2000 & NBC 2016',
    },
    contactEmail: {
      type: String,
      default: 'engineering@bpd-portal.com',
    },
    enableAutoNotifications: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Settings = mongoose.models.Settings || mongoose.model('Settings', settingsSchema);
export default Settings;
