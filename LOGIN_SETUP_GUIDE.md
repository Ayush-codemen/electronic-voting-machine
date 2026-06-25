# Login System - Setup Guide

## Problem Fixed

Previously, logins returned: **"Unexpected token '<', "<!DOCTYPE "... is not valid JSON"**

This error has been fixed! The issue was that the API was returning HTML (server errors) instead of JSON.

## What Was Fixed

1. **Converted Server Actions to Client-Side API Calls**
   - Changed from `'use server'` async functions to `'use client'` components
   - Now properly handles JSON responses
   - Better error handling for network issues

2. **Added Response Type Validation**
   - Checks that API returns valid JSON before parsing
   - Shows clear "Server error: Invalid response format" message if not JSON
   - Prevents JSON parsing errors

3. **Token Storage**
   - Auth tokens now stored in localStorage for client-side access
   - Allows for proper session management
   - Can be extended with cookie-based sessions later

4. **Database Connection Configuration**
   - Added MongoDB connection variables to `.env.development.local`
   - JWT secrets configured
   - API URL properly set

## Setup Instructions

### Step 1: Configure Environment Variables

Add these to `.env.local` or `.env.development.local`:

```env
# MongoDB Connection (choose one)

# Option A: Local MongoDB
MONGODB_URI=mongodb://localhost:27017/evm

# Option B: MongoDB Atlas (Cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/evm?retryWrites=true&w=majority

# JWT Secrets (generate with: openssl rand -base64 32)
JWT_SECRET=your-super-secret-jwt-key-here
JWT_REFRESH_SECRET=your-super-secret-refresh-key-here

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### Step 2: Start MongoDB

#### Option A: Local MongoDB

```bash
# macOS with Homebrew
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

#### Option B: MongoDB Atlas (Cloud)

1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Replace `MONGODB_URI` with your connection string

### Step 3: Create Test Admin Account

Create a seed script or use MongoDB directly:

```javascript
// MongoDB shell or MongoDB Compass

db.admins.insertOne({
  name: "System Admin",
  email: "admin@example.com",
  password: "$2b$10$...", // hashed password (use bcrypt)
  role: "admin",
  createdAt: new Date(),
  lastLogin: null
})
```

Or use bcrypt to hash the password first:

```bash
node -e "
const bcrypt = require('bcrypt');
bcrypt.hash('admin123', 10, (err, hash) => {
  console.log(hash);
});
"
```

### Step 4: Restart Dev Server

```bash
pnpm dev
```

### Step 5: Test Login

1. Go to http://localhost:3000/admin-login
2. Enter credentials:
   - Email: `admin@example.com`
   - Password: `admin123`
3. Click Login

## Expected Behavior

### Success
- Login button becomes "Logging in..."
- Redirects to `/admin/dashboard`
- User is authenticated

### Database Connection Error
- Shows: "Server error"
- Check MongoDB is running
- Verify MONGODB_URI is correct

### Invalid Credentials
- Shows: "Invalid credentials"
- Create the test account first
- Verify email and password

### JSON Parsing Error (FIXED)
- Old error: "Unexpected token '<'"
- Now fixed: Shows specific error message
- Helps debug actual issue

## Troubleshooting

| Error | Solution |
|-------|----------|
| "Server error" | MongoDB not running or MONGODB_URI incorrect |
| "Invalid credentials" | Check email/password in database |
| "Network error" | Dev server not running on http://localhost:3000 |
| "Invalid response format" | API route returning HTML (check server logs) |
| Page won't load | Check that all environment variables are set |

## Files Modified

- `app/admin-login/page.tsx` - Changed to `'use client'`
- `app/officer-login/page.tsx` - Changed to `'use client'`
- `app/voter-login/page.tsx` - Changed to `'use client'`
- `.env.development.local` - Added MongoDB and JWT config
- `lib/db/connection.ts` - Better error handling

## Testing Without MongoDB

For quick testing without MongoDB setup:

1. Mock the API response in the fetch call
2. Or set up MongoDB Atlas (free tier)
3. Or use a MongoDB Docker container:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Next Steps

- Create test data (admin, officer, voter accounts)
- Test voter registration
- Test voting booth flow
- Deploy to Vercel (use Vercel Postgres or MongoDB Atlas)

## Support

If you still see JSON parsing errors:

1. Check browser console (F12) for actual error message
2. Check server logs for API error
3. Verify `.env.local` file exists and has all variables
4. Restart dev server after changing env variables
