import mongoose, { Document } from 'mongoose';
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
export declare const Expense: mongoose.Model<ExpenseDocument, {}, {}, {}, mongoose.Document<unknown, {}, ExpenseDocument, {}, {}> & ExpenseDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Expense.d.ts.map