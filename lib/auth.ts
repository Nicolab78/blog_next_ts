import { AuthUser } from '@/types';

// Simple auth system using localStorage (client-side only for demo)
// In production, use proper JWT tokens, httpOnly cookies, etc.

const AUTH_KEY = 'blog_auth_user';

export function saveAuthUser(user: AuthUser): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    window.dispatchEvent(new Event('userChanged'));
  }
}

export function getAuthUser(): AuthUser | null {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(AUTH_KEY);
    if (data) {
      return JSON.parse(data);
    }
  }
  return null;
}

export function clearAuthUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(AUTH_KEY);
    window.dispatchEvent(new Event('userChanged'));
  }
}

export function isAuthenticated(): boolean {
  return getAuthUser() !== null;
}