import { 
  SyncRequest, 
  SyncResponse, 
  Conflict, 
  BaseRecord,
  Deceased,
  Contributor,
  Contribution,
  Expense,
  Arrears,
  Settings
} from '../types';
import {
  Deceased as DeceasedModel,
  Contributor as ContributorModel,
  Contribution as ContributionModel,
  Expense as ExpenseModel,
  Arrears as ArrearsModel,
  Settings as SettingsModel
} from '../models';

export class SyncService {
  /**
   * Process sync request and return server changes
   */
  static async processSync(syncRequest: SyncRequest): Promise<SyncResponse> {
    const { clientChanges, lastSyncTimestamp } = syncRequest;
    const conflicts: Conflict[] = [];
    const syncTimestamp = new Date();

    // Process client changes for each record type
    await this.processClientChanges('deceased', clientChanges.deceased, conflicts);
    await this.processClientChanges('contributors', clientChanges.contributors, conflicts);
    await this.processClientChanges('contributions', clientChanges.contributions, conflicts);
    await this.processClientChanges('expenses', clientChanges.expenses, conflicts);
    await this.processClientChanges('arrears', clientChanges.arrears, conflicts);
    await this.processClientChanges('settings', clientChanges.settings, conflicts);

    // Get server changes since last sync
    const serverChanges = await this.getServerChanges(lastSyncTimestamp);

    return {
      serverChanges,
      conflicts,
      syncTimestamp
    };
  }

  /**
   * Process client changes for a specific record type
   */
  private static async processClientChanges(
    recordType: string,
    clientRecords: BaseRecord[],
    conflicts: Conflict[]
  ): Promise<void> {
    for (const clientRecord of clientRecords) {
      if (clientRecord.isDeleted) {
        await this.handleClientDeletion(recordType, clientRecord, conflicts);
      } else {
        await this.handleClientUpdate(recordType, clientRecord, conflicts);
      }
    }
  }

  /**
   * Handle client record updates
   */
  private static async handleClientUpdate(
    recordType: string,
    clientRecord: BaseRecord,
    conflicts: Conflict[]
  ): Promise<void> {
    const model = this.getModel(recordType);
    if (!model) return;

    const existingRecord = await model.findById(clientRecord._id);
    
    if (!existingRecord) {
      // New record from client
      await this.createRecord(recordType, clientRecord);
    } else {
      // Check for conflicts
      if (clientRecord.updatedAt > existingRecord.updatedAt) {
        // Client version is newer, update server
        await this.updateRecord(recordType, clientRecord);
      } else if (clientRecord.updatedAt < existingRecord.updatedAt) {
        // Server version is newer, create conflict
        conflicts.push({
          recordType: recordType as any,
          recordId: clientRecord._id!,
          clientVersion: clientRecord,
          serverVersion: existingRecord.toObject(),
          resolution: 'manual'
        });
      }
      // If timestamps are equal, no conflict
    }
  }

  /**
   * Handle client record deletions
   */
  private static async handleClientDeletion(
    recordType: string,
    clientRecord: BaseRecord,
    conflicts: Conflict[]
  ): Promise<void> {
    const model = this.getModel(recordType);
    if (!model) return;

    const existingRecord = await model.findById(clientRecord._id);
    
    if (existingRecord) {
      if (clientRecord.updatedAt > existingRecord.updatedAt) {
        // Client deletion is newer, delete on server
        await model.findByIdAndUpdate(clientRecord._id, { 
          isDeleted: true, 
          updatedAt: new Date() 
        });
      } else if (clientRecord.updatedAt < existingRecord.updatedAt) {
        // Server has newer version, create conflict
        conflicts.push({
          recordType: recordType as any,
          recordId: clientRecord._id!,
          clientVersion: clientRecord,
          serverVersion: existingRecord.toObject(),
          resolution: 'manual'
        });
      }
    }
  }

  /**
   * Get server changes since last sync
   */
  private static async getServerChanges(lastSyncTimestamp: Date) {
    const query = { updatedAt: { $gt: lastSyncTimestamp } };

    return {
      deceased: await DeceasedModel.find(query).lean() as any,
      contributors: await ContributorModel.find(query).lean() as any,
      contributions: await ContributionModel.find(query).lean() as any,
      expenses: await ExpenseModel.find(query).lean() as any,
      arrears: await ArrearsModel.find(query).lean() as any,
      settings: await SettingsModel.find(query).lean() as any
    };
  }

  /**
   * Create a new record
   */
  private static async createRecord(recordType: string, record: BaseRecord): Promise<void> {
    const model = this.getModel(recordType);
    if (!model) return;

    const newRecord = new model(record);
    newRecord.isSynced = true;
    await newRecord.save();
  }

  /**
   * Update an existing record
   */
  private static async updateRecord(recordType: string, record: BaseRecord): Promise<void> {
    const model = this.getModel(recordType);
    if (!model) return;

    await model.findByIdAndUpdate(record._id, {
      ...record,
      isSynced: true,
      updatedAt: new Date()
    });
  }

  /**
   * Get model by record type
   */
  private static getModel(recordType: string): any {
    switch (recordType) {
      case 'deceased':
        return DeceasedModel;
      case 'contributors':
        return ContributorModel;
      case 'contributions':
        return ContributionModel;
      case 'expenses':
        return ExpenseModel;
      case 'arrears':
        return ArrearsModel;
      case 'settings':
        return SettingsModel;
      default:
        return null;
    }
  }

  /**
   * Resolve conflicts manually
   */
  static async resolveConflict(
    recordType: string,
    recordId: string,
    resolution: 'client' | 'server'
  ): Promise<void> {
    const model = this.getModel(recordType);
    if (!model) return;

    if (resolution === 'client') {
      // Keep client version (already processed in sync)
      return;
    } else if (resolution === 'server') {
      // Keep server version, mark client record as synced
      await model.findByIdAndUpdate(recordId, { isSynced: true });
    }
  }
}
