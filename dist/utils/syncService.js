"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SyncService = void 0;
const models_1 = require("../models");
class SyncService {
    static async processSync(syncRequest) {
        const { clientChanges, lastSyncTimestamp } = syncRequest;
        const conflicts = [];
        const syncTimestamp = new Date();
        await this.processClientChanges('deceased', clientChanges.deceased, conflicts);
        await this.processClientChanges('contributors', clientChanges.contributors, conflicts);
        await this.processClientChanges('contributions', clientChanges.contributions, conflicts);
        await this.processClientChanges('expenses', clientChanges.expenses, conflicts);
        await this.processClientChanges('arrears', clientChanges.arrears, conflicts);
        await this.processClientChanges('settings', clientChanges.settings, conflicts);
        const serverChanges = await this.getServerChanges(lastSyncTimestamp);
        return {
            serverChanges,
            conflicts,
            syncTimestamp
        };
    }
    static async processClientChanges(recordType, clientRecords, conflicts) {
        for (const clientRecord of clientRecords) {
            if (clientRecord.isDeleted) {
                await this.handleClientDeletion(recordType, clientRecord, conflicts);
            }
            else {
                await this.handleClientUpdate(recordType, clientRecord, conflicts);
            }
        }
    }
    static async handleClientUpdate(recordType, clientRecord, conflicts) {
        const model = this.getModel(recordType);
        if (!model)
            return;
        const existingRecord = await model.findById(clientRecord._id);
        if (!existingRecord) {
            await this.createRecord(recordType, clientRecord);
        }
        else {
            if (clientRecord.updatedAt > existingRecord.updatedAt) {
                await this.updateRecord(recordType, clientRecord);
            }
            else if (clientRecord.updatedAt < existingRecord.updatedAt) {
                conflicts.push({
                    recordType: recordType,
                    recordId: clientRecord._id,
                    clientVersion: clientRecord,
                    serverVersion: existingRecord.toObject(),
                    resolution: 'manual'
                });
            }
        }
    }
    static async handleClientDeletion(recordType, clientRecord, conflicts) {
        const model = this.getModel(recordType);
        if (!model)
            return;
        const existingRecord = await model.findById(clientRecord._id);
        if (existingRecord) {
            if (clientRecord.updatedAt > existingRecord.updatedAt) {
                await model.findByIdAndUpdate(clientRecord._id, {
                    isDeleted: true,
                    updatedAt: new Date()
                });
            }
            else if (clientRecord.updatedAt < existingRecord.updatedAt) {
                conflicts.push({
                    recordType: recordType,
                    recordId: clientRecord._id,
                    clientVersion: clientRecord,
                    serverVersion: existingRecord.toObject(),
                    resolution: 'manual'
                });
            }
        }
    }
    static async getServerChanges(lastSyncTimestamp) {
        const query = { updatedAt: { $gt: lastSyncTimestamp } };
        return {
            deceased: await models_1.Deceased.find(query).lean(),
            contributors: await models_1.Contributor.find(query).lean(),
            contributions: await models_1.Contribution.find(query).lean(),
            expenses: await models_1.Expense.find(query).lean(),
            arrears: await models_1.Arrears.find(query).lean(),
            settings: await models_1.Settings.find(query).lean()
        };
    }
    static async createRecord(recordType, record) {
        const model = this.getModel(recordType);
        if (!model)
            return;
        const newRecord = new model(record);
        newRecord.isSynced = true;
        await newRecord.save();
    }
    static async updateRecord(recordType, record) {
        const model = this.getModel(recordType);
        if (!model)
            return;
        await model.findByIdAndUpdate(record._id, {
            ...record,
            isSynced: true,
            updatedAt: new Date()
        });
    }
    static getModel(recordType) {
        switch (recordType) {
            case 'deceased':
                return models_1.Deceased;
            case 'contributors':
                return models_1.Contributor;
            case 'contributions':
                return models_1.Contribution;
            case 'expenses':
                return models_1.Expense;
            case 'arrears':
                return models_1.Arrears;
            case 'settings':
                return models_1.Settings;
            default:
                return null;
        }
    }
    static async resolveConflict(recordType, recordId, resolution) {
        const model = this.getModel(recordType);
        if (!model)
            return;
        if (resolution === 'client') {
            return;
        }
        else if (resolution === 'server') {
            await model.findByIdAndUpdate(recordId, { isSynced: true });
        }
    }
}
exports.SyncService = SyncService;
//# sourceMappingURL=syncService.js.map