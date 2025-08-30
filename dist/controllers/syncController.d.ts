import { Request, Response } from 'express';
export declare class SyncController {
    static sync(req: Request, res: Response): Promise<void>;
    static resolveConflict(req: Request, res: Response): Promise<void>;
    static getSyncStatus(req: Request, res: Response): Promise<void>;
}
//# sourceMappingURL=syncController.d.ts.map