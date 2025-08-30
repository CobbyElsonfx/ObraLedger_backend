import mongoose, { Document, Schema } from 'mongoose';
import { Settings as SettingsType } from '../types';

export interface SettingsDocument extends Document {
  key: string;
  value: string;
  description?: string;
  isDeleted: boolean;
  isSynced: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const settingsSchema = new Schema<SettingsDocument>({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  value: {
    type: String,
    required: true,
  },
  description: {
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
    default: true, // Settings are always synced
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt
});

// Create indexes
settingsSchema.index({ key: 1 });
settingsSchema.index({ isDeleted: 1 });
settingsSchema.index({ updatedAt: 1 });

export const Settings = mongoose.model<SettingsDocument>('Settings', settingsSchema);
