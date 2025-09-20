import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MovieService } from './movie.service';
import { UserService } from '../services/user.service';
import { Genre, Movie } from './movie.model';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Welcome Section -->
    <section class="mb-5 fade-in-up" *ngIf="userService.isLoggedIn()">
      <div class="glass rounded-4 p-4 text-center">
        <div class="d-flex align-items-center justify-content-center gap-3 mb-3">
          <img [src]="userService.user()?.avatar" class="rounded-circle" width="60" height="60" alt="Avatar">
          <div>
            <h2 class="h4 mb-1">Welcome back, {{ userService.user()?.name }}!</h2>
            <p class="text-muted mb-0">Discover your next favorite movie</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Hero Section -->
    <section class="mb-5 fade-in-up">
      <div class="hero-banner rounded-4 position-relative overflow-hidden">
        <div class="hero-overlay d-flex align-items-center">
          <div class="container">
            <div class="row">
              <div class="col-lg-8">
                <h1 class="display-5 fw-bold mb-3 slide-in-left animate-delay-1">
                  Discover Amazing Movies
                </h1>
                <p class="lead mb-4 slide-in-right animate-delay-2">
                  Explore a curated collection of films from different genres and eras. 
                  Find your next cinematic adventure.
                </p>
                <div class="d-flex gap-3 slide-in-left animate-delay-3">
                  <a href="#movies" class="btn btn-primary btn-lg">
                    <i class="bi bi-play-circle me-2"></i>Browse Movies
                  </a>
                  <button class="btn btn-outline-light btn-lg" *ngIf="userService.isLoggedIn()">
                    <i class="bi bi-bookmark me-2"></i>My Watchlist
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Filter Section -->
    <section class="mb-4" id="movies">
      <div class="d-flex align-items-center justify-content-between gap-3 fade-in-up">
        <div>
          <h2 class="h4 m-0">Discover Movies</h2>
          <p class="text-muted small mb-0">{{ filtered().length }} movies found</p>
        </div>
        <div class="d-flex gap-2 align-items-center">
          <label class="text-secondary small fw-semibold">
            <i class="bi bi-funnel me-1"></i>Genre
          </label>
          <select class="form-select form-select-sm bg-dark text-white border-secondary" 
                  [ngModel]="selectedGenre()" (ngModelChange)="setGenre($event)">
            <option [ngValue]="''">All Genres</option>
            <option *ngFor="let g of genres" [ngValue]="g">{{ g }}</option>
          </select>
        </div>
      </div>
    </section>

    <!-- Movies Grid -->
    <div class="row g-4">
      <div class="col-12 col-sm-6 col-md-4 col-lg-3" 
           *ngFor="let m of filtered(); let i = index; trackBy: trackByMovieId">
        <div class="card card-dark h-100 position-relative hover-rise overflow-hidden fade-in-up"
             [style.animation-delay]="(i * 0.1) + 's'">
          
          <!-- Rating Badge -->
          <span class="badge bg-warning text-dark rating-badge">
            <i class="bi bi-star-fill me-1"></i>{{ m.rating }}
          </span>

          <!-- Watchlist Button -->
          <button class="btn btn-sm position-absolute top-0 start-0 m-2 opacity-75 hover-opacity-100"
                  *ngIf="userService.isLoggedIn()"
                  (click)="toggleWatchlist(m.id)"
                  [class.btn-danger]="isInWatchlist(m.id)"
                  [class.btn-outline-light]="!isInWatchlist(m.id)">
            <i class="bi" [class.bi-bookmark-fill]="isInWatchlist(m.id)" 
               [class.bi-bookmark]="!isInWatchlist(m.id)"></i>
          </button>

          <!-- Movie Poster -->
          <img [src]="m.posterUrl" 
               class="card-img-top" 
               [alt]="m.title" 
               loading="lazy" 
               (error)="onImageError($event)" 
               (load)="onImageLoad($event)" />

          <div class="card-body d-flex flex-column">
            <h3 class="h6 mb-1 text-white fw-bold">{{ m.title }}</h3>
            <div class="text-secondary small mb-2">
              <i class="bi bi-calendar3 me-1"></i>{{ m.year }} • 
              <i class="bi bi-clock me-1"></i>{{ m.runtimeMins }}m
            </div>
            
            <!-- Genres -->
            <div class="mb-2">
              <span class="badge rounded-pill bg-secondary me-1 mb-1" 
                    *ngFor="let g of m.genres">{{ g }}</span>
            </div>
            
            <!-- Overview -->
            <p class="text-secondary small flex-grow-1">{{ m.overview | slice:0:110 }}...</p>
            
            <!-- Action Button -->
            <a class="btn btn-primary mt-2" [routerLink]="['/movie', m.id]">
              <i class="bi bi-eye me-2"></i>View Details
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div class="text-center py-5 fade-in-up" *ngIf="filtered().length === 0">
      <div class="glass rounded-4 p-5">
        <i class="bi bi-film fs-1 text-muted mb-3"></i>
        <h3 class="h5 text-muted">No movies found</h3>
        <p class="text-muted">Try adjusting your genre filter to see more movies.</p>
        <button class="btn btn-primary" (click)="setGenre('')">
          <i class="bi bi-arrow-clockwise me-2"></i>Show All Movies
        </button>
      </div>
    </div>
  `,
})
export class HomePage {
  protected readonly genres: Genre[];
  protected readonly selectedGenre = signal<Genre | ''>('');
  protected readonly allMovies: ReturnType<typeof signal<Movie[]>>;
  protected readonly filtered = computed(() => {
    const g = this.selectedGenre();
    const list = this.allMovies();
    return g ? list.filter(m => m.genres.includes(g)) : list;
  });

  constructor(
    private readonly movieService: MovieService,
    protected readonly userService: UserService
  ) {
    this.genres = this.movieService.getGenres();
    this.allMovies = signal<Movie[]>(this.movieService.getAll());
  }

  protected setGenre(g: Genre | '') { 
    this.selectedGenre.set(g); 
  }

  protected trackByMovieId(index: number, movie: Movie): number {
    return movie.id;
  }

  protected isInWatchlist(movieId: number): boolean {
    return this.userService.isInWatchlist(movieId);
  }

  protected toggleWatchlist(movieId: number): void {
    if (this.isInWatchlist(movieId)) {
      this.userService.removeFromWatchlist(movieId);
    } else {
      this.userService.addToWatchlist(movieId);
    }
  }

  protected onImageError(event: any) {
    console.error('Image failed to load:', event.target.src);
    // Set a fallback image with red theme
    event.target.src = 'https://via.placeholder.com/342x513/2d1515/dc2626?text=No+Image';
  }

  protected onImageLoad(event: any) {
    console.log('Image loaded successfully:', event.target.src);
  }
}


