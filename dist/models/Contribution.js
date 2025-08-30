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
exports.Contribution = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const contributionSchema = new mongoose_1.Schema({
    deceasedId: {
        type: String,
        required: true,
    },
    contributorId: {
        type: String,
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    date: {
        type: Date,
        required: true,
        default: Date.now,
    },
    paymentMethod: {
        type: String,
        enum: ['cash', 'mobile_money', 'bank_transfer', 'other'],
        required: true,
    },
    receiptNumber: {
        type: String,
        required: false,
        trim: true,
    },
    notes: {
        type: String,
        required: false,
        trim: true,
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
contributionSchema.index({ deceasedId: 1 });
contributionSchema.index({ contributorId: 1 });
contributionSchema.index({ date: 1 });
contributionSchema.index({ isDeleted: 1 });
contributionSchema.index({ updatedAt: 1 });
exports.Contribution = mongoose_1.default.model('Contribution', contributionSchema);
//# sourceMappingURL=Contribution.js.map