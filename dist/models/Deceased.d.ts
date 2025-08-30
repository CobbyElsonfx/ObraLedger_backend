import mongoose, { Document } from 'mongoose';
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
export declare const Deceased: mongoose.Model<DeceasedDocument, {}, {}, {}, mongoose.Document<unknown, {}, DeceasedDocument, {}, {}> & DeceasedDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=Deceased.d.ts.map