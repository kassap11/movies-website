import { Injectable } from '@angular/core';

export interface MovieCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
}

export interface MovieCrew {
  movieId: number;
  cast: MovieCrewMember[];
  crew: MovieCrewMember[];
  lastUpdated: number;
}

@Injectable({
  providedIn: 'root'
})
export class MovieCrewService {
  private readonly API_KEY = 'demo_key'; // In a real app, you'd use a real API key
  private readonly BASE_URL = 'https://api.themoviedb.org/3';
  private readonly IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
  
  private crewCache = new Map<number, MovieCrew>();

  constructor() {}

  async getMovieCrew(movieId: number): Promise<MovieCrew> {
    // Check cache first
    const cached = this.crewCache.get(movieId);
    if (cached && this.isCacheValid(cached.lastUpdated)) {
      return cached;
    }

    try {
      // For demo purposes, we'll generate mock data
      // In a real app, you'd make an API call to TMDB or similar
      const crew = await this.generateMockCrew(movieId);
      this.crewCache.set(movieId, crew);
      return crew;
    } catch (error) {
      console.error('Error fetching movie crew:', error);
      throw error;
    }
  }

  private async generateMockCrew(movieId: number): Promise<MovieCrew> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Generate mock crew data based on movie ID
    const cast: MovieCrewMember[] = [
      {
        id: 1,
        name: 'Lead Actor',
        job: 'Actor',
        department: 'Acting'
      },
      {
        id: 2,
        name: 'Lead Actress',
        job: 'Actor',
        department: 'Acting'
      },
      {
        id: 3,
        name: 'Supporting Actor',
        job: 'Actor',
        department: 'Acting'
      }
    ];

    const crew: MovieCrewMember[] = [
      {
        id: 10,
        name: 'Director Name',
        job: 'Director',
        department: 'Directing'
      },
      {
        id: 11,
        name: 'Producer Name',
        job: 'Producer',
        department: 'Production'
      },
      {
        id: 12,
        name: 'Screenwriter Name',
        job: 'Screenplay',
        department: 'Writing'
      }
    ];

    return {
      movieId,
      cast,
      crew,
      lastUpdated: Date.now()
    };
  }

  private isCacheValid(lastUpdated: number): boolean {
    const CACHE_DURATION = 60 * 60 * 1000; // 1 hour
    return Date.now() - lastUpdated < CACHE_DURATION;
  }

  clearCache(): void {
    this.crewCache.clear();
  }

  // Method to simulate fetching from real API (for future implementation)
  private async fetchFromAPI(movieId: number): Promise<MovieCrew> {
    const url = `${this.BASE_URL}/movie/${movieId}/credits?api_key=${this.API_KEY}`;
    
    // This would be the real API call
    // const response = await fetch(url);
    // const data = await response.json();
    
    throw new Error('API not implemented - using mock data');
  }
}
