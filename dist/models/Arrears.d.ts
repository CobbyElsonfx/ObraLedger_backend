import mongoose, { Document } from 'mongoose';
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
export declare const Arrears: mongoose.Model<ArrearsDocument, {}, {}, {}, mongoose.Document<unknown, {}, ArrearsDocument, {}, {}> & ArrearsDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Arrears.d.ts.map