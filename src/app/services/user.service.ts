import { Injectable, signal, computed } from '@angular/core';
import { CookieService, UserSession } from './cookie.service';

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  preferences?: {
    favoriteGenres?: string[];
    watchlist?: string[];
    theme?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly currentUser = signal<User | null>(null);
  private readonly isLoading = signal(false);
  private readonly error = signal<string | null>(null);

  // Computed properties
  public readonly isLoggedIn = computed(() => this.currentUser() !== null);
  public readonly user = computed(() => this.currentUser());
  public readonly loading = computed(() => this.isLoading());
  public readonly userError = computed(() => this.error());

  constructor(private cookieService: CookieService) {
    this.initializeUser();
  }

  private initializeUser(): void {
    const session = this.cookieService.getSession();
    if (session) {
      this.currentUser.set({
        id: session.id,
        email: session.email,
        name: session.name,
        preferences: this.cookieService.getUserPreferences()
      });
    }
  }

  async login(email: string, password: string): Promise<boolean> {
    this.isLoading.set(true);
    this.error.set(null);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Demo login - in real app, this would be an API call
      if (email && password) {
        const user: User = {
          id: this.generateUserId(),
          email: email,
          name: this.extractNameFromEmail(email),
          avatar: this.generateAvatar(email),
          preferences: {
            favoriteGenres: [],
            watchlist: [],
            theme: 'dark-red'
          }
        };

        // Create session
        const session: UserSession = {
          id: user.id,
          email: user.email,
          name: user.name,
          loginTime: Date.now(),
          lastActivity: Date.now()
        };

        // Save to cookies
        this.cookieService.setSession(session);
        this.cookieService.setUserPreferences(user.preferences || {});
        this.cookieService.setThemePreference('dark-red');

        // Update state
        this.currentUser.set(user);
        this.isLoading.set(false);
        return true;
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Login failed');
      this.isLoading.set(false);
      return false;
    }
  }

  logout(): void {
    this.cookieService.clearSession();
    this.currentUser.set(null);
    this.error.set(null);
  }

  updateUserPreferences(preferences: Partial<User['preferences']>): void {
    const currentUser = this.currentUser();
    if (currentUser) {
      const updatedPreferences = {
        ...currentUser.preferences,
        ...preferences
      };
      
      const updatedUser = {
        ...currentUser,
        preferences: updatedPreferences
      };

      this.currentUser.set(updatedUser);
      this.cookieService.setUserPreferences(updatedPreferences);
    }
  }

  addToWatchlist(movieId: string | number): void {
    const currentUser = this.currentUser();
    if (currentUser && currentUser.preferences) {
      const watchlist = currentUser.preferences.watchlist || [];
      const idStr = movieId.toString();
      if (!watchlist.includes(idStr)) {
        this.updateUserPreferences({
          watchlist: [...watchlist, idStr]
        });
      }
    }
  }

  removeFromWatchlist(movieId: string | number): void {
    const currentUser = this.currentUser();
    if (currentUser && currentUser.preferences) {
      const watchlist = currentUser.preferences.watchlist || [];
      const idStr = movieId.toString();
      this.updateUserPreferences({
        watchlist: watchlist.filter(id => id !== idStr)
      });
    }
  }

  isInWatchlist(movieId: string | number): boolean {
    const currentUser = this.currentUser();
    const idStr = movieId.toString();
    return currentUser?.preferences?.watchlist?.includes(idStr) || false;
  }

  addFavoriteGenre(genre: string): void {
    const currentUser = this.currentUser();
    if (currentUser && currentUser.preferences) {
      const favoriteGenres = currentUser.preferences.favoriteGenres || [];
      if (!favoriteGenres.includes(genre)) {
        this.updateUserPreferences({
          favoriteGenres: [...favoriteGenres, genre]
        });
      }
    }
  }

  removeFavoriteGenre(genre: string): void {
    const currentUser = this.currentUser();
    if (currentUser && currentUser.preferences) {
      const favoriteGenres = currentUser.preferences.favoriteGenres || [];
      this.updateUserPreferences({
        favoriteGenres: favoriteGenres.filter(g => g !== genre)
      });
    }
  }

  updateLastActivity(): void {
    this.cookieService.updateLastActivity();
  }

  private generateUserId(): string {
    return 'user_' + Math.random().toString(36).substr(2, 9);
  }

  private extractNameFromEmail(email: string): string {
    const username = email.split('@')[0];
    return username.charAt(0).toUpperCase() + username.slice(1);
  }

  private generateAvatar(email: string): string {
    // Generate a simple avatar URL based on email
    const hash = this.hashCode(email);
    const colors = ['dc2626', 'ef4444', 'f87171', 'fca5a5'];
    const color = colors[Math.abs(hash) % colors.length];
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=${color}&color=fff&size=200`;
  }

  private hashCode(str: string): number {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return hash;
  }
}
