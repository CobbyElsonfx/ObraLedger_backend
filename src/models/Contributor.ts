import mongoose, { Document, Schema } from 'mongoose';
import { Contributor as ContributorType } from '../types';

export interface ContributorDocument extends Document {
  name: string;
  phone: string;
  email?: string;
  religion: 'christian' | 'muslim' | 'other';
  address?: string;
  isActive: boolean;
  expectedContribution: number;
  notes?: string;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contributorSchema = new Schema<ContributorDocument>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: false,
    trim: true,
    lowercase: true,
  },
  religion: {
    type: String,
    enum: ['christian', 'muslim', 'other'],
    required: true,
  },
  address: {
    type: String,
    required: false,
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  expectedContribution: {
    type: Number,
    required: true,
    min: 0,
  },
  notes: {
    type: String,
    required: false,
    trim: true,
  },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  isSynced: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt
});

// Create indexes
contributorSchema.index({ name: 1 });
contributorSchema.index({ religion: 1 });
contributorSchema.index({ isActive: 1 });
contributorSchema.index({ isDeleted: 1 });
contributorSchema.index({ updatedAt: 1 });

export const Contributor = mongoose.model<ContributorDocument>('Contributor', contributorSchema);
