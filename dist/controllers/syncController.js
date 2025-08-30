"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncController = void 0;
const syncService_1 = require("../utils/syncService");
class SyncController {
    static async sync(req, res) {
        try {
            const syncRequest = req.body;
            if (!syncRequest.clientChanges || !syncRequest.lastSyncTimestamp) {
                res.status(400).json({
                    success: false,
                    error: 'Invalid sync request format'
                });
                return;
            }
            const syncResponse = await syncService_1.SyncService.processSync(syncRequest);
            res.json({
                success: true,
                data: syncResponse
            });
        }
        catch (error) {
            console.error('Sync error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error during sync'
            });
        }
    }
    static async resolveConflict(req, res) {
        try {
            const { recordType, recordId, resolution } = req.body;
            if (!recordType || !recordId || !resolution) {
                res.status(400).json({
                    success: false,
                    error: 'Record type, record ID, and resolution are required'
                });
                return;
            }
            if (!['client', 'server'].includes(resolution)) {
                res.status(400).json({
                    success: false,
                    error: 'Resolution must be either "client" or "server"'
                });
                return;
            }
            await syncService_1.SyncService.resolveConflict(recordType, recordId, resolution);
            res.json({
                success: true,
                message: 'Conflict resolved successfully'
            });
        }
        catch (error) {
            console.error('Conflict resolution error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error during conflict resolution'
            });
        }
    }
    static async getSyncStatus(req, res) {
        try {
            res.json({
                success: true,
                data: {
                    serverTimestamp: new Date(),
                    syncEnabled: true
                }
            });
        }
        catch (error) {
            console.error('Get sync status error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }
}
exports.SyncController = SyncController;
//# sourceMappingURL=syncController.js.map