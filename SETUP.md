# Electronic Voting Machine - Setup Instructions

## Prerequisites

- Node.js 16+
- MongoDB (local or MongoDB Atlas)
- npm or pnpm

## Installation

1. **Install dependencies:**
```bash
pnpm install
```

2. **Set up environment variables:**

Create a `.env.local` file in the root directory with the following variables:

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/evm_db

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_minimum_32_chars
JWT_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_super_secret_refresh_key_here
REFRESH_TOKEN_EXPIRY=7d

# Voter Hash Secret (for vote anonymity)
VOTER_HASH_SECRET=your_voter_hash_secret_key

# App Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

3. **Generate secure secrets:**

For JWT_SECRET and REFRESH_TOKEN_SECRET, generate random strings:
```bash
# On Mac/Linux
openssl rand -base64 32

# On Windows (PowerShell)
[Convert]::ToBase64String([System.Security.Cryptography.RNGCryptoServiceProvider]::new().GetBytes(32))
```

## MongoDB Setup

### Option 1: Local MongoDB
```bash
# Install MongoDB Community Edition
# Then start the MongoDB service
mongod
```

### Option 2: MongoDB Atlas (Recommended)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string and add to MONGODB_URI

## Running the Application

```bash
pnpm dev
```

Visit `http://localhost:3000` in your browser.

## Creating Test Accounts

### Admin Account
```bash
# Create admin via MongoDB directly or through API
{
  "name": "Admin User",
  "email": "admin@evm.com",
  "password": "hashedPassword", // Use bcrypt to hash
  "lastLogin": null
}
```

### Officer Account
```bash
{
  "name": "Officer Name",
  "email": "officer@evm.com",
  "password": "hashedPassword",
  "electionId": "election_id",
  "status": "active"
}
```

## First-Time Setup

1. **Create an Election:**
   - Login as Admin
   - Go to Elections menu
   - Create a new election

2. **Create Political Parties:**
   - Go to Parties menu
   - Add political parties with symbols and colors

3. **Add Candidates:**
   - Go to Candidates menu
   - Add candidates to elections

4. **Register Voters:**
   - Voters go to `/voter/register`
   - Complete registration form
   - Admin approves voters from Voters menu

5. **Start Voting:**
   - Election status changes to "active" at startTime
   - Voters can cast their votes

## Key Features

- **Three User Roles:** Admin, Officer, Voter
- **Secure Authentication:** JWT tokens with httpOnly cookies
- **Vote Anonymity:** Voter IDs are hashed, receipts are anonymous
- **One Person, One Vote:** Enforced at database level
- **Real-time Updates:** Socket.io integration ready
- **Audit Logging:** All sensitive actions logged

## API Endpoints

### Authentication
- `POST /api/auth/admin-login` - Admin login
- `POST /api/auth/officer-login` - Officer login
- `POST /api/auth/voter-login` - Voter login
- `POST /api/auth/voter-register` - Voter registration
- `POST /api/auth/logout` - Logout
- `POST /api/auth/refresh` - Refresh token

### Elections
- `POST /api/elections/create` - Create election (Admin only)
- `GET /api/elections/list` - List all elections

### Parties
- `POST /api/parties/create` - Create party (Admin only)
- `GET /api/parties/list` - List parties

### Candidates
- `POST /api/candidates/create` - Create candidate (Admin only)
- `GET /api/candidates/list` - List candidates

### Users
- `GET /api/users/list` - List voters (with status filter)
- `PATCH /api/users/[id]/approve` - Approve/reject voter (Admin only)

## Troubleshooting

### MongoDB Connection Error
- Verify MONGODB_URI in .env.local
- Check MongoDB service is running
- Ensure IP address is whitelisted (for MongoDB Atlas)

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti :3000 | xargs kill -9

# Or use different port
pnpm dev -- --port 3001
```

### Authentication Errors
- Ensure JWT_SECRET is set in .env.local
- Clear cookies and try logging in again
- Check token expiry times

## Production Deployment

1. Set `NODE_ENV=production`
2. Use strong JWT_SECRET and REFRESH_TOKEN_SECRET
3. Configure CORS with specific domain
4. Use HTTPS everywhere
5. Set up rate limiting
6. Enable MongoDB backups
7. Configure audit logging
8. Set up monitoring and alerts

## Support

For issues or questions, please refer to the implementation plan in `/v0_plans/pragmatic-method.md`
