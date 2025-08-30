import mongoose, { Document } from 'mongoose';
export interface SettingsDocument extends Document {
    key: string;
    value: string;
    description?: string;
    isDeleted: boolean;
    isSynced: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Settings: mongoose.Model<SettingsDocument, {}, {}, {}, mongoose.Document<unknown, {}, SettingsDocument, {}, {}> & SettingsDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Settings.d.ts.map