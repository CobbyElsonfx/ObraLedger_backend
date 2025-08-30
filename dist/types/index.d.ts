export interface BaseRecord {
    _id?: string;
    updatedAt: Date;
    isDeleted: boolean;
    isSynced?: boolean;
    createdAt: Date;
}
export type UserRole = 'admin' | 'recorder' | 'viewer' | 'auditor';
export interface User extends BaseRecord {
    email: string;
    password: string;
    name: string;
    role: UserRole;
    isActive: boolean;
}
export interface Deceased extends BaseRecord {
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
}
export interface Contributor extends BaseRecord {
    name: string;
    phone: string;
    email?: string;
    religion: 'christian' | 'muslim' | 'other';
    address?: string;
    isActive: boolean;
    expectedContribution: number;
    notes?: string;
}
export interface Contribution extends BaseRecord {
    deceasedId: string;
    contributorId: string;
    amount: number;
    date: Date;
    paymentMethod: 'cash' | 'mobile_money' | 'bank_transfer' | 'other';
    receiptNumber?: string;
    notes?: string;
}
export interface Expense extends BaseRecord {
    deceasedId: string;
    description: string;
    amount: number;
    date: Date;
    category: 'transport' | 'food' | 'materials' | 'services' | 'other';
    receiptNumber?: string;
    notes?: string;
}
export interface Arrears extends BaseRecord {
    contributorId: string;
    deceasedId: string;
    expectedAmount: number;
    paidAmount: number;
    balance: number;
    dueDate: Date;
    isOverdue: boolean;
}
export interface Settings extends BaseRecord {
    key: string;
    value: string;
    description?: string;
}
export interface SyncRequest {
    clientChanges: {
        deceased: Deceased[];
        contributors: Contributor[];
        contributions: Contribution[];
        expenses: Expense[];
        arrears: Arrears[];
        settings: Settings[];
    };
    lastSyncTimestamp: Date;
}
export interface SyncResponse {
    serverChanges: {
        deceased: Deceased[];
        contributors: Contributor[];
        contributions: Contribution[];
        expenses: Expense[];
        arrears: Arrears[];
        settings: Settings[];
    };
    conflicts: Conflict[];
    syncTimestamp: Date;
}
export interface Conflict {
    recordType: 'deceased' | 'contributors' | 'contributions' | 'expenses' | 'arrears' | 'settings';
    recordId: string;
    clientVersion: BaseRecord;
    serverVersion: BaseRecord;
    resolution: 'client' | 'server' | 'manual';
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface LoginResponse {
    user: {
        id: string;
        email: string;
        name: string;
        role: UserRole;
        isActive: boolean;
        createdAt: string;
        updatedAt: string;
        isDeleted: boolean;
        isSynced: boolean;
    };
    token: string;
    expiresIn: string;
}
export interface RegisterRequest {
    email: string;
    password: string;
    name: string;
    role: UserRole;
}
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface JWTPayload {
    userId: string;
    email: string;
    role: UserRole;
    iat?: number;
    exp?: number;
}
export interface AuthenticatedRequest extends Request {
    user?: JWTPayload;
}
//# sourceMappingURL=index.d.ts.map