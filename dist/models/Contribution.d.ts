import mongoose, { Document } from 'mongoose';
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
export declare const Contribution: mongoose.Model<ContributionDocument, {}, {}, {}, mongoose.Document<unknown, {}, ContributionDocument, {}, {}> & ContributionDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Contribution.d.ts.map