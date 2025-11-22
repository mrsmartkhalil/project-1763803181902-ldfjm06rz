# Admin Authentication System

## 🔐 Overview

The admin panel is now protected with a login system. Users must authenticate before accessing the CMS.

## 📍 Access Points

### Login Page
- **URL:** `/admin/login`
- **Purpose:** Admin authentication
- **Navigation:** Available in main navigation as "تسجيل الدخول"

### Admin Panel
- **URL:** `/admin`
- **Protection:** Requires authentication
- **Redirect:** Unauthenticated users are redirected to `/admin/login`

## 🔑 Default Credentials

⚠️ **Important:** Change these credentials in production!

```
Username: admin
Password: admin123
```

## 🛡️ Security Features

### 1. Session Management
- Uses browser `sessionStorage` for session data
- Session expires after **2 hours** of inactivity
- Automatic redirect to login on session expiration

### 2. Route Protection
- Admin panel checks authentication on page load
- Redirects unauthenticated users to login
- Shows loading state during authentication check

### 3. Logout Functionality
- Logout button in admin panel header
- Clears session data
- Redirects to login page

## 🔧 How It Works

### Authentication Flow
```
1. User visits /admin
2. System checks if authenticated
3. If YES → Show admin panel
4. If NO → Redirect to /admin/login
```

### Login Process
```
1. User enters credentials at /admin/login
2. System validates against stored credentials
3. If VALID → Create session + redirect to /admin
4. If INVALID → Show error message
```

### Session Storage
- `admin_authenticated`: Boolean flag
- `admin_login_time`: Timestamp for expiration check

## 📝 Customization

### Change Login Credentials

Edit `lib/auth.ts`:

```typescript
export const ADMIN_CREDENTIALS = {
  username: 'your_username',
  password: 'your_secure_password',
};
```

### Change Session Duration

Edit `lib/auth.ts` in the `isAuthenticated()` function:

```typescript
// Current: 2 hours
const twoHoursInMs = 2 * 60 * 60 * 1000;

// Change to 1 hour
const oneHourInMs = 1 * 60 * 60 * 1000;
```

### Add Multiple Users

For production, consider implementing:
- Database-backed user management
- Password hashing (bcrypt, argon2)
- JWT tokens for stateless auth
- Role-based access control (RBAC)

## 🚀 Production Recommendations

### 1. Use Environment Variables
```env
ADMIN_USERNAME=your_secure_username
ADMIN_PASSWORD=your_hashed_password
```

### 2. Implement Proper Authentication
Consider using:
- **NextAuth.js** - Full-featured auth for Next.js
- **Clerk** - Managed authentication service
- **Auth0** - Enterprise-grade auth platform
- **Supabase Auth** - Open-source auth with PostgreSQL

### 3. Add Password Hashing
```typescript
import bcrypt from 'bcrypt';

// Hash password
const hashedPassword = await bcrypt.hash(password, 10);

// Verify password
const isValid = await bcrypt.compare(password, hashedPassword);
```

### 4. Add Rate Limiting
Protect against brute force attacks:
- Limit login attempts (e.g., 5 attempts per 15 minutes)
- Add CAPTCHA after failed attempts
- Log suspicious activity

### 5. Use HTTPS
Always use HTTPS in production to protect credentials in transit.

### 6. Add Two-Factor Authentication (2FA)
For additional security, implement 2FA using:
- TOTP (Time-based One-Time Password)
- SMS verification
- Email verification codes

## 📂 File Structure

```
lib/
  └── auth.ts                 # Authentication utilities

app/
  └── admin/
      ├── login/
      │   └── page.tsx        # Login page
      └── page.tsx            # Protected admin panel
```

## 🐛 Troubleshooting

### Can't access admin panel
- Check if you're using correct credentials
- Clear browser storage and try again
- Check browser console for errors

### Session expires too quickly
- Increase session duration in `lib/auth.ts`
- Check system time is correct

### Login not working
- Verify credentials in `lib/auth.ts`
- Check browser console for errors
- Ensure JavaScript is enabled

## 🔄 Testing

### Test Login Flow
1. Visit `/admin` → Should redirect to `/admin/login`
2. Enter wrong credentials → Should show error
3. Enter correct credentials → Should redirect to `/admin`
4. Click logout → Should redirect to `/admin/login`
5. Try accessing `/admin` again → Should redirect to login

### Test Session Expiration
1. Login to admin panel
2. Wait 2+ hours (or reduce timeout in code)
3. Refresh page → Should redirect to login

## 📞 Support

For questions or issues with the authentication system, refer to:
- Next.js authentication documentation
- The main README.md file
- Auth provider documentation (if using NextAuth, Clerk, etc.)
