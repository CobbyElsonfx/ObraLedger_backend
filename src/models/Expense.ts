import mongoose, { Document, Schema } from 'mongoose';
import { Expense as ExpenseType } from '../types';

export interface ExpenseDocument extends Document {
  deceasedId: string;
  description: string;
  amount: number;
  date: Date;
  category: 'transport' | 'food' | 'materials' | 'services' | 'other';
  receiptNumber?: string;
  notes?: string;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const expenseSchema = new Schema<ExpenseDocument>({
  deceasedId: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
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
  category: {
    type: String,
    enum: ['transport', 'food', 'materials', 'services', 'other'],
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
expenseSchema.index({ deceasedId: 1 });
expenseSchema.index({ category: 1 });
expenseSchema.index({ date: 1 });
expenseSchema.index({ isDeleted: 1 });
expenseSchema.index({ updatedAt: 1 });

export const Expense = mongoose.model<ExpenseDocument>('Expense', expenseSchema);
