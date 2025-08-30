import mongoose, { Document, Schema } from 'mongoose';
import { Contribution as ContributionType } from '../types';

export interface ContributionDocument extends Document {
  deceasedId: string;
  contributorId: string;
  amount: number;
  date: Date;
  paymentMethod: 'cash' | 'mobile_money' | 'bank_transfer' | 'other';
  receiptNumber?: string;
  notes?: string;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contributionSchema = new Schema<ContributionDocument>({
  deceasedId: {
    type: String,
    required: true,
  },
  contributorId: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  date: {
    type: Date,
    required: true,
    default: Date.now,
  },
  paymentMethod: {
    type: String,
    enum: ['cash', 'mobile_money', 'bank_transfer', 'other'],
    required: true,
  },
  receiptNumber: {
    type: String,
    required: false,
    trim: true,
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
contributionSchema.index({ deceasedId: 1 });
contributionSchema.index({ contributorId: 1 });
contributionSchema.index({ date: 1 });
contributionSchema.index({ isDeleted: 1 });
contributionSchema.index({ updatedAt: 1 });

export const Contribution = mongoose.model<ContributionDocument>('Contribution', contributionSchema);
