"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const models_1 = require("../models");
const jwt_1 = require("../utils/jwt");
class AuthController {
    static async login(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                res.status(400).json({
                    success: false,
                    error: 'Email and password are required'
                });
                return;
            }
            const user = await models_1.User.findOne({
                email: email.toLowerCase(),
                isDeleted: false
            });
            if (!user || !user.isActive) {
                res.status(401).json({
                    success: false,
                    error: 'Invalid email or password'
                });
                return;
            }
            const isPasswordValid = await user.comparePassword(password);
            if (!isPasswordValid) {
                res.status(401).json({
                    success: false,
                    error: 'Invalid email or password'
                });
                return;
            }
            const token = (0, jwt_1.generateToken)({
                userId: user._id.toString(),
                email: user.email,
                role: user.role
            });
            const response = {
                user: {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    isActive: user.isActive,
                    createdAt: user.createdAt.toISOString(),
                    updatedAt: user.updatedAt.toISOString(),
                    isDeleted: user.isDeleted,
                    isSynced: user.isSynced
                },
                token,
                expiresIn: process.env.JWT_EXPIRES_IN || '7d'
            };
            res.json({
                success: true,
                data: response
            });
        }
        catch (error) {
            console.error('Login error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }
    static async register(req, res) {
        try {
            const { email, password, name, role } = req.body;
            if (!email || !password || !name || !role) {
                res.status(400).json({
                    success: false,
                    error: 'All fields are required'
                });
                return;
            }
            const existingUser = await models_1.User.findOne({
                email: email.toLowerCase(),
                isDeleted: false
            });
            if (existingUser) {
                res.status(409).json({
                    success: false,
                    error: 'User with this email already exists'
                });
                return;
            }
            const user = new models_1.User({
                email: email.toLowerCase(),
                password,
                name,
                role
            });
            await user.save();
            const token = (0, jwt_1.generateToken)({
                userId: user._id.toString(),
                email: user.email,
                role: user.role
            });
            const response = {
                user: {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    isActive: user.isActive,
                    createdAt: user.createdAt.toISOString(),
                    updatedAt: user.updatedAt.toISOString(),
                    isDeleted: user.isDeleted,
                    isSynced: user.isSynced
                },
                token,
                expiresIn: process.env.JWT_EXPIRES_IN || '7d'
            };
            res.status(201).json({
                success: true,
                data: response
            });
        }
        catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }
    static async getProfile(req, res) {
        try {
            const userId = req.user?.userId;
            if (!userId) {
                res.status(401).json({
                    success: false,
                    error: 'Authentication required'
                });
                return;
            }
            const user = await models_1.User.findById(userId).select('-password');
            if (!user || user.isDeleted) {
                res.status(404).json({
                    success: false,
                    error: 'User not found'
                });
                return;
            }
            res.json({
                success: true,
                data: user
            });
        }
        catch (error) {
            console.error('Get profile error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }
    static async createDefaultAdmin() {
        try {
            const existingAdmin = await models_1.User.findOne({
                email: 'admin@obraledger.com',
                isDeleted: false
            });
            if (!existingAdmin) {
                const adminUser = new models_1.User({
                    email: 'admin@obraledger.com',
                    password: 'admin123',
                    name: 'System Administrator',
                    role: 'admin',
                    isActive: true
                });
                await adminUser.save();
                console.log('✅ Default admin user created');
            }
        }
        catch (error) {
            console.error('❌ Error creating default admin:', error);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map