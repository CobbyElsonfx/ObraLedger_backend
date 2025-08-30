import mongoose, { Document, Schema } from 'mongoose';
import { Deceased as DeceasedType } from '../types';

export interface DeceasedDocument extends Document {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  deathDate: Date;
  burialDate: Date;
  photo?: string;
  representativeName: string;
  representativePhone: string;
  representativeEmail?: string;
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const deceasedSchema = new Schema<DeceasedDocument>({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  age: {
    type: Number,
    required: true,
    min: 0,
    max: 150,
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true,
  },
  deathDate: {
    type: Date,
    required: true,
  },
  burialDate: {
    type: Date,
    required: true,
  },
  photo: {
    type: String, // Base64 encoded image
    required: false,
  },
  representativeName: {
    type: String,
    required: true,
    trim: true,
  },
  representativePhone: {
    type: String,
    required: true,
    trim: true,
  },
  representativeEmail: {
    type: String,
    required: false,
    trim: true,
    lowercase: true,
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending',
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
deceasedSchema.index({ name: 1 });
deceasedSchema.index({ status: 1 });
deceasedSchema.index({ isDeleted: 1 });
deceasedSchema.index({ updatedAt: 1 });
deceasedSchema.index({ burialDate: 1 });

export const Deceased = mongoose.model<DeceasedDocument>('Deceased', deceasedSchema);
