# Test Credentials - Development Mode

When MongoDB is not available, the system automatically falls back to mock authentication. Use these credentials to test the application:

## Admin Login
- **Portal URL**: http://localhost:3000/admin-login
- **Email**: admin@example.com
- **Password**: admin123

## Officer Login
- **Portal URL**: http://localhost:3000/officer-login
- **Email**: officer@example.com
- **Password**: officer123

## Voter Login
- **Portal URL**: http://localhost:3000/voter-login
- **Voter ID**: voter@example.com
- **Password**: voter123

## How It Works

The system has a built-in fallback authentication system that activates when:
1. MongoDB connection fails
2. User is not found in the database
3. Database is not configured

This allows you to test the application immediately without setting up a database.

## For Production

To disable mock authentication:
1. Set up a MongoDB instance (local or Atlas)
2. Configure MONGODB_URI in .env.local
3. Restart the dev server

The system will automatically prioritize database authentication and only use mock auth as a fallback.

## Implementation Details

Mock authentication is located in: `lib/auth/mock-auth.ts`

To add more test users, edit the mock users array in that file.

**Important**: Mock authentication is strictly for development only. Always use proper authentication with a real database in production.
