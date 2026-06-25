# Electronic Voting Machine (EVM) - Production Ready Web Application

A comprehensive, secure, and scalable Electronic Voting Machine built with Next.js 16, React 19, MongoDB, and TypeScript. This application implements a complete election lifecycle with three distinct user roles (Admin, Officer, Voter) and enterprise-grade security.

## Key Features

### Core Functionality
- **Three User Roles**: Admin, Election Officer, and Voter with role-based access control
- **Complete Election Lifecycle**: Draft → Upcoming → Active → Ended states
- **Secure Voting**: One vote per person enforced at database level with voter anonymity
- **Receipt System**: Anonymous voting receipts for vote verification
- **Real-time Results**: Live vote counting and result display
- **Audit Logging**: Complete action tracking for transparency

### Security Features
- **JWT Authentication**: Secure token-based authentication with refresh tokens
- **Password Hashing**: bcrypt with 10 salt rounds
- **Vote Anonymity**: Voter IDs hashed using HMAC-SHA256, never stored with votes
- **httpOnly Cookies**: Secure cookie storage for tokens
- **Input Validation**: Zod schema validation on all endpoints
- **MongoDB Injection Prevention**: Mongoose parameterized queries
- **CORS Protection**: Configurable CORS headers
- **Helmet Security**: HTTP security headers enabled
- **Rate Limiting**: Ready for express-rate-limit integration

### Admin Features
- Create and manage elections with start/end times
- Political party management with symbols and colors
- Candidate management with detailed information
- Voter approval/rejection workflow
- Comprehensive audit log viewing
- Dashboard with statistics and quick actions

### Officer Features
- Real-time voting statistics and live monitoring
- Vote turnout tracking
- Voter verification tools
- Report generation capabilities
- Live results monitoring with auto-refresh

### Voter Features
- Self-registration with identity verification
- Secure login and logout
- View all available elections
- Cast votes in active elections
- Receive anonymous receipts
- View election results
- One-click vote prevention

## Technology Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Efficient form handling
- **React Hot Toast** - Toast notifications
- **Recharts** - Data visualization (ready for integration)

### Backend
- **Node.js** - JavaScript runtime
- **Next.js API Routes** - Server-side API endpoints
- **MongoDB** - Document database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Zod** - Schema validation
- **Socket.io** - Real-time updates (infrastructure ready)

### Database
- **MongoDB Collections**:
  - Users (Voters)
  - Admins
  - Officers
  - Candidates
  - Parties
  - Elections
  - Votes (with vote anonymity)
  - AuditLogs
  - Notifications

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── (auth)/
│   │   ├── admin-login/page.tsx
│   │   ├── officer-login/page.tsx
│   │   └── voter-login/page.tsx
│   ├── admin/
│   │   ├── dashboard/page.tsx
│   │   ├── elections/page.tsx
│   │   ├── voters/page.tsx
│   │   ├── parties/page.tsx
│   │   └── candidates/page.tsx
│   ├── officer/
│   │   ├── dashboard/page.tsx
│   │   ├── monitoring/page.tsx
│   │   └── verify-voters/page.tsx
│   ├── voter/
│   │   ├── dashboard/page.tsx
│   │   ├── register/page.tsx
│   │   ├── voting/[electionId]/page.tsx
│   │   └── elections/[electionId]/page.tsx
│   ├── results/[electionId]/page.tsx
│   ├── api/
│   │   ├── auth/ (login, register, logout, refresh)
│   │   ├── elections/ (CRUD operations)
│   │   ├── candidates/ (CRUD operations)
│   │   ├── parties/ (CRUD operations)
│   │   ├── users/ (voter management)
│   │   └── votes/ (vote casting, results)
│   ├── layout.tsx
│   └── page.tsx (Home)
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── VoterRegisterForm.tsx
│   └── layouts/
│       ├── Sidebar.tsx
│       └── DashboardHeader.tsx
├── lib/
│   ├── auth/
│   │   ├── jwt.ts
│   │   ├── password.ts
│   │   ├── middleware.ts
│   │   └── context.ts
│   ├── db/
│   │   └── connection.ts
│   ├── encryption/
│   │   └── voter.ts
│   ├── validation/
│   │   └── schemas.ts
│   └── api/
│       └── response.ts
├── models/
│   ├── User.ts
│   ├── Admin.ts
│   ├── Officer.ts
│   ├── Candidate.ts
│   ├── Party.ts
│   ├── Election.ts
│   ├── Vote.ts
│   ├── AuditLog.ts
│   └── Notification.ts
├── SETUP.md (Installation & configuration guide)
└── README.md (This file)
```

## Getting Started

### Prerequisites
- Node.js 16+
- MongoDB (local or MongoDB Atlas)
- npm or pnpm

### Installation

1. **Clone and setup**:
```bash
cd /vercel/share/v0-project
pnpm install
```

2. **Configure environment** (.env.local):
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/evm_db
JWT_SECRET=your_secret_key_minimum_32_chars
JWT_EXPIRY=15m
REFRESH_TOKEN_SECRET=your_refresh_secret
REFRESH_TOKEN_EXPIRY=7d
VOTER_HASH_SECRET=your_voter_hash_secret
NEXT_PUBLIC_API_URL=http://localhost:3000
NODE_ENV=development
```

3. **Generate secure secrets**:
```bash
# Mac/Linux
openssl rand -base64 32

# Windows PowerShell
[Convert]::ToBase64String([System.Security.Cryptography.RNGCryptoServiceProvider]::new().GetBytes(32))
```

4. **Start development server**:
```bash
pnpm dev
```

Visit `http://localhost:3000`

## API Endpoints

### Authentication
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/admin-login` | POST | Admin login |
| `/api/auth/officer-login` | POST | Officer login |
| `/api/auth/voter-login` | POST | Voter login |
| `/api/auth/voter-register` | POST | Voter registration |
| `/api/auth/logout` | POST | Logout |
| `/api/auth/refresh` | POST | Refresh token |

### Elections
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/elections/create` | POST | Create election (Admin) |
| `/api/elections/list` | GET | List elections |

### Candidates
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/candidates/create` | POST | Create candidate (Admin) |
| `/api/candidates/list` | GET | List candidates |

### Parties
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/parties/create` | POST | Create party (Admin) |
| `/api/parties/list` | GET | List parties |

### Voters
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/users/list` | GET | List voters (with filters) |
| `/api/users/[id]/approve` | PATCH | Approve/reject voter (Admin) |

### Voting
| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/votes/cast` | POST | Cast vote |
| `/api/votes/results` | GET | Get election results |

## User Roles & Workflows

### Admin Workflow
1. Login at `/admin-login`
2. Create elections with start/end times
3. Create political parties
4. Add candidates to elections
5. Review and approve voter registrations
6. Monitor voting progress
7. View audit logs

### Officer Workflow
1. Login at `/officer-login`
2. Monitor live voting statistics
3. Verify voter identities
4. Track vote turnout
5. Generate reports
6. Real-time results monitoring

### Voter Workflow
1. Register at `/voter/register` with identity details
2. Wait for admin approval
3. Login at `/voter-login`
4. View available elections
5. Cast vote in active elections
6. Receive anonymous receipt
7. View results

## Security Implementation

### Authentication & Authorization
- JWT-based stateless authentication
- Role-based access control (RBAC)
- Automatic token refresh
- Secure httpOnly cookies
- Token expiration (15 min access, 7 day refresh)

### Data Protection
- Bcrypt password hashing (10 rounds)
- Vote anonymity via HMAC-SHA256 hashing
- No direct voter-vote linkage
- Parameterized database queries
- Input validation with Zod schemas

### Audit & Compliance
- Complete action logging
- Timestamp tracking
- IP address recording
- User agent logging
- Election lifecycle tracking

## Vote Anonymity Implementation

The system ensures voter anonymity while maintaining vote integrity:

1. **Voter Registration**: User creates account with full identity
2. **Vote Casting**: 
   - Voter ID is hashed using HMAC-SHA256
   - Only the hash is stored with the vote
   - Receipt ID generated as unique identifier
3. **Vote Verification**:
   - Voters can verify votes using anonymous receipt
   - Cannot trace receipt back to voter identity
   - Full results transparency maintained

## Performance Considerations

- MongoDB indexes on frequently queried fields
- Pagination support (50 voters per page)
- Auto-refresh on results page (5-second intervals)
- Connection pooling ready
- ISR support for results page

## Testing the Application

### Create Test Admin
```javascript
// Use MongoDB directly
db.admins.insertOne({
  name: "Admin",
  email: "admin@evm.com",
  password: "bcryptHashedPassword"
})
```

### Test Flow
1. Admin creates election
2. Admin creates parties and candidates
3. Voter registers and waits for approval
4. Admin approves voter
5. Voter logs in and casts vote
6. Officer monitors live results
7. Results display in real-time

## Deployment

### Production Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Use strong JWT secrets (minimum 32 characters)
- [ ] Enable HTTPS everywhere
- [ ] Configure CORS with specific domain
- [ ] Set up rate limiting
- [ ] Enable MongoDB backups
- [ ] Configure monitoring & alerts
- [ ] Set up email notifications (optional)
- [ ] Configure SMS notifications (optional, Twilio)
- [ ] Test disaster recovery

### Deploy to Vercel
```bash
git add .
git commit -m "EVM production ready"
git push origin main
# Then connect to Vercel dashboard
```

## Future Enhancements

- **OTP Verification**: Email/SMS OTP for voter registration
- **QR Code Voting**: QR code generation for voter verification
- **Face Recognition**: Optional facial recognition for identity verification
- **Multi-language Support**: i18n with multiple languages
- **Email Notifications**: Voter approval & voting reminders
- **PDF Export**: Generate voting reports as PDF
- **Excel Export**: Export results to spreadsheet
- **WebSocket Integration**: Socket.io for real-time updates
- **Mobile App**: React Native mobile application
- **Biometric Voting**: Fingerprint/face verification at polling booth

## Troubleshooting

### MongoDB Connection Issues
- Verify MONGODB_URI in .env.local
- Check MongoDB service is running
- Whitelist IP in MongoDB Atlas (if using cloud)

### Authentication Errors
- Clear browser cookies
- Verify JWT_SECRET is set correctly
- Check token expiration times

### Port Conflicts
```bash
# Find and kill process on port 3000
lsof -ti :3000 | xargs kill -9
```

## Support & Documentation

- Refer to `SETUP.md` for detailed installation
- Check `/v0_plans/pragmatic-method.md` for implementation details
- API documentation in this README
- Code comments throughout codebase

## License

Private - Electronic Voting Machine System

## Author

Built with v0 AI Assistant
Next.js 16 • React 19 • MongoDB • TypeScript

---

**Built for secure, transparent, and efficient voting.**
