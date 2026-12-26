import mongoose from 'mongoose';
import { isValidHttpUrl } from '../utils/helpers.js';

export const JOB_TYPES = ['Full-time', 'Internship', 'Part-time'];

export const APPLICATION_STATUSES = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Offered',
  'Rejected',
];

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required.'],
      trim: true,
      maxlength: [120, 'Company name cannot exceed 120 characters.'],
    },
    jobTitle: {
      type: String,
      required: [true, 'Job title is required.'],
      trim: true,
      maxlength: [120, 'Job title cannot exceed 120 characters.'],
    },
    jobType: {
      type: String,
      enum: {
        values: JOB_TYPES,
        message: `Job type must be one of: ${JOB_TYPES.join(', ')}.`,
      },
      default: 'Full-time',
    },
    location: {
      type: String,
      trim: true,
      maxlength: [120, 'Location cannot exceed 120 characters.'],
      default: '',
    },
    applicationDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}.`,
      },
      default: 'Applied',
    },
    jobDescription: {
      type: String,
      trim: true,
      maxlength: [5000, 'Job description cannot exceed 5000 characters.'],
      default: '',
    },
    jobPostingUrl: {
      type: String,
      trim: true,
      maxlength: [500, 'Job posting URL cannot exceed 500 characters.'],
      default: '',
      validate: {
        validator: isValidHttpUrl,
        message: 'Job posting URL must be a valid http:// or https:// URL.',
      },
    },
    hrContact: {
      type: String,
      trim: true,
      maxlength: [200, 'HR contact cannot exceed 200 characters.'],
      default: '',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [3000, 'Notes cannot exceed 3000 characters.'],
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Indexes for fast filtering, sorting, and lookup
applicationSchema.index({ status: 1 });
applicationSchema.index({ jobType: 1 });
applicationSchema.index({ applicationDate: -1, createdAt: -1 });
applicationSchema.index({ companyName: 1, jobTitle: 1 });

const Application = mongoose.model('Application', applicationSchema);

export default Application;
