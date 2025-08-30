import { Request, Response, NextFunction } from 'express';
import { JWTPayload, UserRole } from '../types';
export interface AuthenticatedRequest extends Request {
    user?: JWTPayload;
}
export declare const authenticateToken: (req: AuthenticatedRequest, res: Response, next: NextFunction) => Promise<void>;
export declare const requireRole: (roles: UserRole[]) => (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
export declare const requireAdmin: (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
export declare const requireRecorder: (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
export declare const requireViewer: (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
export declare const requireAuditor: (req: AuthenticatedRequest, res: Response, next: NextFunction) => void;
//# sourceMappingURL=auth.d.ts.map