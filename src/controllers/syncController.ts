import { Request, Response } from 'express';
import { SyncService } from '../utils/syncService';
import { SyncRequest, ApiResponse } from '../types';

export class SyncController {
  /**
   * Handle sync request
   */
  static async sync(req: Request, res: Response): Promise<void> {
    try {
      const syncRequest: SyncRequest = req.body;

      // Validate request
      if (!syncRequest.clientChanges || !syncRequest.lastSyncTimestamp) {
        res.status(400).json({
          success: false,
          error: 'Invalid sync request format'
        });
        return;
      }

      // Process sync
      const syncResponse = await SyncService.processSync(syncRequest);

      res.json({
        success: true,
        data: syncResponse
      });

    } catch (error) {
      console.error('Sync error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during sync'
      });
    }
  }

  /**
   * Resolve conflicts
   */
  static async resolveConflict(req: Request, res: Response): Promise<void> {
    try {
      const { recordType, recordId, resolution } = req.body;

      // Validate input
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

      // Resolve conflict
      await SyncService.resolveConflict(recordType, recordId, resolution);

      res.json({
        success: true,
        message: 'Conflict resolved successfully'
      });

    } catch (error) {
      console.error('Conflict resolution error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error during conflict resolution'
      });
    }
  }

  /**
   * Get sync status
   */
  static async getSyncStatus(req: Request, res: Response): Promise<void> {
    try {
      // This could return server timestamp and other sync-related info
      res.json({
        success: true,
        data: {
          serverTimestamp: new Date(),
          syncEnabled: true
        }
      });

    } catch (error) {
      console.error('Get sync status error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}
