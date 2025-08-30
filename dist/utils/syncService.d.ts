import { SyncRequest, SyncResponse } from '../types';
export declare class SyncService {
    static processSync(syncRequest: SyncRequest): Promise<SyncResponse>;
    private static processClientChanges;
    private static handleClientUpdate;
    private static handleClientDeletion;
    private static getServerChanges;
    private static createRecord;
    private static updateRecord;
    private static getModel;
    static resolveConflict(recordType: string, recordId: string, resolution: 'client' | 'server'): Promise<void>;
}
//# sourceMappingURL=syncService.d.ts.map