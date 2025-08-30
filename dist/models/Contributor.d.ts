import mongoose, { Document } from 'mongoose';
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
export declare const Contributor: mongoose.Model<ContributorDocument, {}, {}, {}, mongoose.Document<unknown, {}, ContributorDocument, {}, {}> & ContributorDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Contributor.d.ts.map