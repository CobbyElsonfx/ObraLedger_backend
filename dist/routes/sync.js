"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const syncController_1 = require("../controllers/syncController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.post('/sync', syncController_1.SyncController.sync);
router.post('/resolve-conflict', syncController_1.SyncController.resolveConflict);
router.get('/status', syncController_1.SyncController.getSyncStatus);
exports.default = router;
//# sourceMappingURL=sync.js.map