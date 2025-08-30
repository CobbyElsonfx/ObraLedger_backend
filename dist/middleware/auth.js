"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuditor = exports.requireViewer = exports.requireRecorder = exports.requireAdmin = exports.requireRole = exports.authenticateToken = void 0;
const jwt_1 = require("../utils/jwt");
const models_1 = require("../models");
const authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1];
        if (!token) {
            res.status(401).json({
                success: false,
                error: 'Access token required'
            });
            return;
        }
        const payload = (0, jwt_1.verifyToken)(token);
        const user = await models_1.User.findById(payload.userId);
        if (!user || !user.isActive || user.isDeleted) {
            res.status(401).json({
                success: false,
                error: 'User not found or inactive'
            });
            return;
        }
        req.user = payload;
        next();
    }
    catch (error) {
        res.status(401).json({
            success: false,
            error: 'Invalid token'
        });
    }
};
exports.authenticateToken = authenticateToken;
const requireRole = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            res.status(401).json({
                success: false,
                error: 'Authentication required'
            });
            return;
        }
        if (!roles.includes(req.user.role)) {
            res.status(403).json({
                success: false,
                error: 'Insufficient permissions'
            });
            return;
        }
        next();
    };
};
exports.requireRole = requireRole;
exports.requireAdmin = (0, exports.requireRole)(['admin']);
exports.requireRecorder = (0, exports.requireRole)(['admin', 'recorder']);
exports.requireViewer = (0, exports.requireRole)(['admin', 'recorder', 'viewer', 'auditor']);
exports.requireAuditor = (0, exports.requireRole)(['admin', 'auditor']);
//# sourceMappingURL=auth.js.map