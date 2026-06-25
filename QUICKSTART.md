# Electronic Voting Machine - Quick Start Guide

Get the EVM up and running in 5 minutes!

## Step 1: Install Dependencies
```bash
cd /vercel/share/v0-project
pnpm install
```

## Step 2: Setup Environment Variables

Create `.env.local` file:
```bash
cp .env.example .env.local
```

Edit `.env.local` and set:
```
MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/evm_db
JWT_SECRET=your_super_secret_key_here_at_least_32_chars
REFRESH_TOKEN_SECRET=your_super_secret_refresh_key_at_least_32_chars
VOTER_HASH_SECRET=your_voter_hash_secret_key
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

### Generate Secure Keys
```bash
# Mac/Linux
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RNGCryptoServiceProvider]::new().GetBytes(32))
```

## Step 3: Setup MongoDB

### Option A: MongoDB Atlas (Cloud) - Recommended
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Copy connection string to MONGODB_URI

### Option B: Local MongoDB
```bash
# Install MongoDB Community Edition
# macOS with Homebrew
brew install mongodb-community
brew services start mongodb-community

# Linux
# Follow: https://docs.mongodb.com/manual/installation/

# Windows
# Download from: https://www.mongodb.com/try/download/community
```

## Step 4: Start Development Server
```bash
pnpm dev
```

Visit `http://localhost:3000` in your browser!

## Step 5: Test the Application

### Login Portals
- **Admin**: http://localhost:3000/admin-login
- **Officer**: http://localhost:3000/officer-login
- **Voter**: http://localhost:3000/voter-login or `/voter/register`

### Create Test Admin (MongoDB Shell)

```javascript
// Connect to MongoDB shell
mongosh "mongodb+srv://your-connection-string"

// Switch to evm_db
use evm_db

// Create admin (password must be bcrypt hashed)
// For testing: use plain text and hash it
db.admins.insertOne({
  name: "Test Admin",
  email: "admin@evm.com",
  password: "$2b$10$YOUR_BCRYPT_HASHED_PASSWORD", // Use bcrypt hash
  lastLogin: null,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

### Create Officer (MongoDB Shell)
```javascript
db.officers.insertOne({
  name: "Test Officer",
  email: "officer@evm.com",
  password: "$2b$10$YOUR_BCRYPT_HASHED_PASSWORD",
  electionId: "your_election_id", // Set after creating election
  status: "active",
  lastLogin: null,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## Testing Workflow

### 1. Admin Creates Election
1. Login: admin@evm.com
2. Go to Elections
3. Click "Create Election"
4. Fill in form with start/end times
5. Click Create

### 2. Admin Creates Parties
1. Go to Parties
2. Click "Create Party"
3. Add party name, symbol, and color
4. Create 2-3 parties

### 3. Admin Adds Candidates
1. Go to Candidates
2. Click "Create Candidate"
3. Select party and election
4. Fill in details
5. Add 3-5 candidates

### 4. Voter Registration
1. Go to http://localhost:3000/voter-login
2. Click "Register here"
3. Fill in voter registration form
4. Submit

### 5. Admin Approves Voters
1. Go to Voters
2. Review pending voters
3. Click "Approve" for voters

### 6. Voter Casts Vote
1. Login as voter
2. View elections
3. Click "Cast Vote" on active election
4. Select candidate
5. Confirm vote
6. Save receipt!

### 7. View Results
1. Go to `/results/[electionId]`
2. See live results
3. Results auto-refresh every 5 seconds

## Feature Overview

### Admin Dashboard
- Create/manage elections
- Add political parties
- Add candidates
- Approve/reject voters
- View statistics

### Officer Dashboard
- Monitor live voting
- Track vote turnout
- View results in real-time
- Generate reports

### Voter Portal
- Register with verification
- Login securely
- Cast vote anonymously
- Receive receipt
- View results

## Troubleshooting

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED
```
**Solution**: 
- Check MongoDB is running
- Verify MONGODB_URI is correct
- Whitelist IP in MongoDB Atlas

### Port 3000 Already in Use
```bash
# Find and kill process
lsof -ti :3000 | xargs kill -9

# Or use different port
pnpm dev -- --port 3001
```

### Module Not Found Errors
```bash
# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### JWT Authentication Issues
```
Error: Invalid token
```
**Solution**:
- Clear browser cookies
- Verify JWT_SECRET in .env.local
- Logout and login again

## API Testing with cURL

### Admin Login
```bash
curl -X POST http://localhost:3000/api/auth/admin-login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@evm.com",
    "password": "your_password"
  }'
```

### List Elections
```bash
curl http://localhost:3000/api/elections/list
```

### Get Results
```bash
curl http://localhost:3000/api/votes/results?electionId=YOUR_ELECTION_ID
```

## Database Management

### View Collections
```bash
# MongoDB Shell
mongosh "mongodb+srv://..."
use evm_db
show collections
```

### Query Voters
```javascript
db.users.find({ status: "pending" })
db.users.find({ status: "approved" })
db.users.find({ status: "voted" })
```

### Query Votes
```javascript
db.votes.find({ electionId: ObjectId("...") })
```

### View Audit Logs
```javascript
db.auditlogs.find().sort({ timestamp: -1 }).limit(10)
```

## Production Deployment

### Build for Production
```bash
pnpm build
pnpm start
```

### Environment Setup
```bash
NODE_ENV=production
# Use strong, random secrets
# Configure HTTPS
# Setup rate limiting
# Configure CORS
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Key URLs

| Page | URL |
|------|-----|
| Home | http://localhost:3000 |
| Admin Login | http://localhost:3000/admin-login |
| Officer Login | http://localhost:3000/officer-login |
| Voter Login | http://localhost:3000/voter-login |
| Voter Register | http://localhost:3000/voter/register |
| Admin Dashboard | http://localhost:3000/admin/dashboard |
| Officer Dashboard | http://localhost:3000/officer/dashboard |
| Voter Dashboard | http://localhost:3000/voter/dashboard |
| Results | http://localhost:3000/results/[electionId] |

## Documentation

- **README.md** - Complete project overview
- **SETUP.md** - Detailed installation guide
- **IMPLEMENTATION_SUMMARY.md** - What's been built
- **QUICKSTART.md** - This file

## Next Steps

1. [x] Install dependencies
2. [x] Setup environment
3. [x] Connect to MongoDB
4. [x] Start dev server
5. [x] Create test data
6. [x] Test workflows
7. [ ] Deploy to production
8. [ ] Setup monitoring
9. [ ] Configure backups
10. [ ] Train administrators

## Support

- Check documentation files
- Review error messages
- Check MongoDB connection
- Verify JWT secrets
- Check browser console

## Performance Tips

- Elections auto-refresh every 5 seconds
- Results update in real-time
- Pagination for large voter lists
- MongoDB indexes optimized
- API responses cached where appropriate

## Security Reminders

✅ Don't share JWT_SECRET or REFRESH_TOKEN_SECRET
✅ Use HTTPS in production
✅ Keep MONGODB_URI private
✅ Rotate secrets regularly
✅ Monitor audit logs
✅ Backup database regularly

---

**Ready to vote electronically!** 

Need help? Check the full documentation in README.md and SETUP.md.
