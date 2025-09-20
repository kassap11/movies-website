import { Injectable } from '@angular/core';

export interface UserSession {
  id: string;
  email: string;
  name?: string;
  loginTime: number;
  lastActivity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CookieService {
  private readonly SESSION_COOKIE = 'movie_session';
  private readonly USER_PREFERENCES = 'user_preferences';
  private readonly THEME_PREFERENCE = 'theme_preference';

  constructor() {}

  // Session Management
  setSession(session: UserSession): void {
    const sessionData = {
      ...session,
      lastActivity: Date.now()
    };
    this.setCookie(this.SESSION_COOKIE, JSON.stringify(sessionData), 7); // 7 days
  }

  getSession(): UserSession | null {
    const sessionData = this.getCookie(this.SESSION_COOKIE);
    if (!sessionData) return null;

    try {
      const session = JSON.parse(sessionData);
      // Check if session is still valid (7 days)
      const now = Date.now();
      const sessionAge = now - session.lastActivity;
      const maxAge = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds

      if (sessionAge > maxAge) {
        this.clearSession();
        return null;
      }

      // Update last activity
      this.updateLastActivity();
      return session;
    } catch (error) {
      console.error('Error parsing session data:', error);
      this.clearSession();
      return null;
    }
  }

  updateLastActivity(): void {
    const session = this.getSession();
    if (session) {
      session.lastActivity = Date.now();
      this.setSession(session);
    }
  }

  clearSession(): void {
    this.deleteCookie(this.SESSION_COOKIE);
  }

  isLoggedIn(): boolean {
    return this.getSession() !== null;
  }

  // User Preferences
  setUserPreferences(preferences: any): void {
    this.setCookie(this.USER_PREFERENCES, JSON.stringify(preferences), 365); // 1 year
  }

  getUserPreferences(): any {
    const prefs = this.getCookie(this.USER_PREFERENCES);
    return prefs ? JSON.parse(prefs) : {};
  }

  setThemePreference(theme: string): void {
    this.setCookie(this.THEME_PREFERENCE, theme, 365);
  }

  getThemePreference(): string {
    return this.getCookie(this.THEME_PREFERENCE) || 'dark-red';
  }

  // Generic Cookie Methods
  setCookie(name: string, value: string, days: number): void {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict`;
  }

  getCookie(name: string): string | null {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
  }

  deleteCookie(name: string): void {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
  }

  // Utility methods
  getAllCookies(): { [key: string]: string } {
    const cookies: { [key: string]: string } = {};
    const ca = document.cookie.split(';');
    
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      const eqPos = c.indexOf('=');
      if (eqPos > 0) {
        const name = c.substring(0, eqPos);
        const value = c.substring(eqPos + 1);
        cookies[name] = value;
      }
    }
    return cookies;
  }

  clearAllCookies(): void {
    const cookies = this.getAllCookies();
    Object.keys(cookies).forEach(cookieName => {
      this.deleteCookie(cookieName);
    });
  }
}
