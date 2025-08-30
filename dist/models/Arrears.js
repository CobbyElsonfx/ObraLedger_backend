"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Arrears = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const arrearsSchema = new mongoose_1.Schema({
    contributorId: {
        type: String,
        required: true,
    },
    deceasedId: {
        type: String,
        required: true,
    },
    expectedAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    paidAmount: {
        type: Number,
        required: true,
        min: 0,
        default: 0,
    },
    balance: {
        type: Number,
        required: true,
        min: 0,
    },
    dueDate: {
        type: Date,
        required: true,
    },
    isOverdue: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    isSynced: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
arrearsSchema.pre('save', function (next) {
    this.balance = this.expectedAmount - this.paidAmount;
    this.isOverdue = this.balance > 0 && new Date() > this.dueDate;
    next();
});
arrearsSchema.index({ contributorId: 1 });
arrearsSchema.index({ deceasedId: 1 });
arrearsSchema.index({ isOverdue: 1 });
arrearsSchema.index({ dueDate: 1 });
arrearsSchema.index({ isDeleted: 1 });
arrearsSchema.index({ updatedAt: 1 });
exports.Arrears = mongoose_1.default.model('Arrears', arrearsSchema);
//# sourceMappingURL=Arrears.js.map