// Simple authentication utility
// In production, use a proper authentication library like NextAuth.js

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123', // Change this in production!
};

export function validateCredentials(username: string, password: string): boolean {
  return username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;
}

export function setAuthSession() {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('admin_authenticated', 'true');
    sessionStorage.setItem('admin_login_time', Date.now().toString());
  }
}

export function clearAuthSession() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('admin_authenticated');
    sessionStorage.removeItem('admin_login_time');
  }
}

export function isAuthenticated(): boolean {
  if (typeof window !== 'undefined') {
    const isAuth = sessionStorage.getItem('admin_authenticated') === 'true';
    const loginTime = sessionStorage.getItem('admin_login_time');

    // Session expires after 2 hours
    if (isAuth && loginTime) {
      const twoHoursInMs = 2 * 60 * 60 * 1000;
      const isExpired = Date.now() - parseInt(loginTime) > twoHoursInMs;

      if (isExpired) {
        clearAuthSession();
        return false;
      }

      return true;
    }
  }

  return false;
}
