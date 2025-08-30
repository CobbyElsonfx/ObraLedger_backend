# Obra Ledger Backend API

Backend API for Obra Ledger - Funeral Management System with Cloud Sync capability.

## 🚀 Features

- **RESTful API** with Express.js
- **JWT Authentication** with role-based access control
- **Two-way Sync** with conflict resolution
- **MongoDB** database with Mongoose ODM
- **TypeScript** for type safety
- **Security** with Helmet, CORS, and rate limiting
- **Logging** with Morgan

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd Backend_Obra
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   # Copy environment template
   cp env.example .env
   
   # Edit .env with your configuration
   ```

4. **Build the project**
   ```bash
   npm run build
   ```

## ⚙️ Configuration

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/obra_ledger

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 🚀 Running the Server

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration (Admin only)
- `GET /api/auth/profile` - Get current user profile

### Sync
- `POST /api/sync/sync` - Two-way sync with server
- `POST /api/sync/resolve-conflict` - Resolve sync conflicts
- `GET /api/sync/status` - Get sync status

### Health Check
- `GET /health` - Server health check

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### User Roles
- **Admin**: Full access to all features
- **Recorder**: Can add/edit records
- **Viewer**: Read-only access to reports
- **Auditor**: Read-only access to financial data

## 🔄 Sync System

### Sync Process
1. Client sends unsynced changes to `/api/sync/sync`
2. Server processes client changes and applies them
3. Server returns its own changes since last sync
4. Client applies server changes to local database

### Conflict Resolution
- **Timestamp-based**: Newer changes win
- **Manual resolution**: Conflicts are flagged for user decision
- **Soft deletes**: Records are marked as deleted rather than removed

### Sync Fields
All records include sync-related fields:
- `isSynced`: Boolean indicating sync status
- `updatedAt`: Timestamp for conflict resolution
- `isDeleted`: Soft delete flag

## 🗄️ Database Schema

### Models
- **User**: Authentication and user management
- **Deceased**: Funeral records
- **Contributor**: Community members
- **Contribution**: Payments from contributors
- **Expense**: Funeral expenses
- **Arrears**: Outstanding payments
- **Settings**: System configuration

### Indexes
Optimized indexes for:
- Email lookups
- Date-based queries
- Sync operations
- Soft delete filtering

## 🛡️ Security

- **Helmet**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Request throttling
- **JWT**: Secure authentication
- **Input Validation**: Request sanitization
- **Password Hashing**: bcrypt for passwords

## 📝 Development

### Project Structure
```
src/
├── controllers/     # Request handlers
├── middleware/      # Express middleware
├── models/         # Mongoose models
├── routes/         # API routes
├── types/          # TypeScript interfaces
├── utils/          # Utility functions
└── server.ts       # Main server file
```

### Available Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests (not implemented yet)

## 🔧 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network connectivity

2. **JWT Token Issues**
   - Check JWT_SECRET in `.env`
   - Verify token expiration
   - Ensure proper Authorization header format

3. **CORS Errors**
   - Update CORS_ORIGIN in `.env`
   - Check frontend URL configuration

### Logs
- Development: Morgan dev format
- Production: Combined format
- Check console for detailed error messages

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add proper error handling
3. Include input validation
4. Write meaningful commit messages
5. Test API endpoints thoroughly

## 📄 License

This project is part of the Obra Ledger Funeral Management System.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check server logs for errors
4. Verify environment configuration
