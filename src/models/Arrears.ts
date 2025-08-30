import mongoose, { Document, Schema } from 'mongoose';
import { Arrears as ArrearsType } from '../types';

export interface ArrearsDocument extends Document {
  contributorId: string;
  deceasedId: string;
  expectedAmount: number;
  paidAmount: number;
  balance: number;
  dueDate: Date;
  isOverdue: boolean;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const arrearsSchema = new Schema<ArrearsDocument>({
  contributorId: {
    type: String,
    required: true,
  },
  deceasedId: {
    type: String,
    required: true,
  },
  expectedAmount: {
    type: Number,
    required: true,
    min: 0,
  },
  paidAmount: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  balance: {
    type: Number,
    required: true,
    min: 0,
  },
  dueDate: {
    type: Date,
    required: true,
  },
  isOverdue: {
    type: Boolean,
    default: false,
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

// Pre-save middleware to calculate balance and overdue status
arrearsSchema.pre('save', function(this: ArrearsDocument, next) {
  this.balance = this.expectedAmount - this.paidAmount;
  this.isOverdue = this.balance > 0 && new Date() > this.dueDate;
  next();
});

// Create indexes
arrearsSchema.index({ contributorId: 1 });
arrearsSchema.index({ deceasedId: 1 });
arrearsSchema.index({ isOverdue: 1 });
arrearsSchema.index({ dueDate: 1 });
arrearsSchema.index({ isDeleted: 1 });
arrearsSchema.index({ updatedAt: 1 });

export const Arrears = mongoose.model<ArrearsDocument>('Arrears', arrearsSchema);
