import mongoose, { Document } from 'mongoose';
export interface UserDocument extends Document {
    email: string;
    password: string;
    name: string;
    role: 'admin' | 'recorder' | 'viewer' | 'auditor';
    isActive: boolean;
    isDeleted: boolean;
    isSynced: boolean;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}
export declare const User: mongoose.Model<UserDocument, {}, {}, {}, mongoose.Document<unknown, {}, UserDocument, {}, {}> & UserDocument & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>;
//# sourceMappingURL=User.d.ts.map