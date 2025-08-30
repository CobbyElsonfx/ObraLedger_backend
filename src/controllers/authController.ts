import { Request, Response } from 'express';
import { User } from '../models';
import { generateToken } from '../utils/jwt';
import { LoginRequest, LoginResponse, RegisterRequest, ApiResponse } from '../types';

export class AuthController {
  /**
   * User login
   */
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password }: LoginRequest = req.body;

      // Validate input
      if (!email || !password) {
        res.status(400).json({
          success: false,
          error: 'Email and password are required'
        });
        return;
      }

      // Find user by email
      const user = await User.findOne({ 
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

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        res.status(401).json({
          success: false,
          error: 'Invalid email or password'
        });
        return;
      }

      // Generate JWT token
      const token = generateToken({
        userId: (user._id as any).toString(),
        email: user.email,
        role: user.role
      });

      // Prepare response
      const response: LoginResponse = {
        user: {
          id: (user._id as any).toString(),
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

    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * User registration (admin only)
   */
  static async register(req: Request, res: Response): Promise<void> {
    try {
      const { email, password, name, role }: RegisterRequest = req.body;

      // Validate input
      if (!email || !password || !name || !role) {
        res.status(400).json({
          success: false,
          error: 'All fields are required'
        });
        return;
      }

      // Check if user already exists
      const existingUser = await User.findOne({ 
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

      // Create new user
      const user = new User({
        email: email.toLowerCase(),
        password,
        name,
        role
      });

      await user.save();

      // Generate JWT token
      const token = generateToken({
        userId: (user._id as any).toString(),
        email: user.email,
        role: user.role
      });

      // Prepare response
      const response: LoginResponse = {
        user: {
          id: (user._id as any).toString(),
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

    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Get current user profile
   */
  static async getProfile(req: Request, res: Response): Promise<void> {
    try {
      const userId = (req as any).user?.userId;
      
      if (!userId) {
        res.status(401).json({
          success: false,
          error: 'Authentication required'
        });
        return;
      }

      const user = await User.findById(userId).select('-password');
      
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

    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  /**
   * Create default admin user
   */
  static async createDefaultAdmin(): Promise<void> {
    try {
      const existingAdmin = await User.findOne({ 
        email: 'admin@obraledger.com',
        isDeleted: false 
      });

      if (!existingAdmin) {
        const adminUser = new User({
          email: 'admin@obraledger.com',
          password: 'admin123',
          name: 'System Administrator',
          role: 'admin',
          isActive: true
        });

        await adminUser.save();
        console.log('✅ Default admin user created');
      }
    } catch (error) {
      console.error('❌ Error creating default admin:', error);
    }
  }
}
