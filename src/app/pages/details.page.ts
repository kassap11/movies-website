import { Component, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EncodeUriPipe } from './encode-uri.pipe';
import { MovieService } from './movie.service';
import { MovieCrewService, MovieCrew } from '../services/movie-crew.service';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-details-page',
  standalone: true,
  imports: [CommonModule, RouterModule, EncodeUriPipe],
  template: `
    <ng-container *ngIf="movie(); else notfound">
      <!-- Hero Section -->
      <div class="hero-banner rounded-4 mb-4 fade-in-up" [ngStyle]="{ 'background-image': 'url(' + movie()?.backdropUrl + ')' }">
        <div class="hero-overlay rounded-4"></div>
        <div class="hero-content position-absolute bottom-0 start-0 p-4">
          <h1 class="display-4 fw-bold text-white mb-2 slide-in-left animate-delay-1">{{ movie()?.title }}</h1>
          <div class="text-white-50 mb-3 slide-in-right animate-delay-2">
            <span class="badge bg-warning text-dark me-2">
              <i class="bi bi-star-fill me-1"></i>{{ movie()?.rating }}/10
            </span>
            {{ movie()?.year }} • {{ movie()?.runtimeMins }}m
          </div>
          <div class="mb-3 slide-in-left animate-delay-3">
            <span class="badge rounded-pill bg-secondary me-1" *ngFor="let g of movie()?.genres">{{ g }}</span>
          </div>
        </div>
      </div>

      <!-- Movie Info Section -->
      <div class="row g-4 mb-5">
        <div class="col-12 col-md-4">
          <div class="position-relative hover-rise rounded-4 overflow-hidden card-dark p-2 fade-in-up animate-delay-2">
            <span class="badge bg-warning text-dark rating-badge">
              <i class="bi bi-star-fill me-1"></i>{{ movie()?.rating }}
            </span>
            <img class="w-100 rounded-3" [src]="movie()?.posterUrl" [alt]="movie()?.title" 
                 (error)="onImageError($event)" (load)="onImageLoad($event)" />
          </div>
        </div>
        <div class="col-12 col-md-8">
          <div class="glass rounded-4 p-4 fade-in-up animate-delay-3">
            <h2 class="h4 mb-3 text-white">Overview</h2>
            <p class="lead text-white-50">{{ movie()?.overview }}</p>

            <div class="mt-4 d-flex flex-wrap gap-2">
              <a class="btn btn-outline-light" routerLink="/">
                <i class="bi bi-arrow-left me-2"></i>Back to Movies
              </a>
              <a class="btn btn-primary" [href]="('https://www.google.com/search?q=' + ((movie()?.title || '') + ' trailer')) | encodeUri" target="_blank" rel="noopener">
                <i class="bi bi-play-circle me-2"></i>Watch Trailer
              </a>
              <button class="btn btn-danger" *ngIf="userService.isLoggedIn()" (click)="toggleWatchlist()">
                <i class="bi" [class.bi-bookmark-fill]="isInWatchlist()" [class.bi-bookmark]="!isInWatchlist()"></i>
                {{ isInWatchlist() ? 'Remove from Watchlist' : 'Add to Watchlist' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Cast & Crew Section -->
      <div class="row g-4" *ngIf="movieCrew(); else loadingCrew">
        <!-- Cast Section -->
        <div class="col-12 col-lg-6">
          <div class="glass rounded-4 p-4 fade-in-up animate-delay-4">
            <h3 class="h5 mb-4 text-white">
              <i class="bi bi-people me-2"></i>Cast
            </h3>
            <div class="row g-2">
              <div class="col-12" *ngFor="let member of movieCrew()?.cast">
                <div class="d-flex align-items-center p-2 rounded-3 hover-rise" style="background: rgba(255,255,255,0.05);">
                  <div class="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                       style="width: 40px; height: 40px;">
                    <i class="bi bi-person-fill text-white"></i>
                  </div>
                  <div class="flex-grow-1">
                    <h6 class="mb-1 text-white">{{ member.name }}</h6>
                    <p class="small text-muted mb-0">{{ member.job }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Crew Section -->
        <div class="col-12 col-lg-6">
          <div class="glass rounded-4 p-4 fade-in-up animate-delay-5">
            <h3 class="h5 mb-4 text-white">
              <i class="bi bi-gear me-2"></i>Crew
            </h3>
            <div class="row g-2">
              <div class="col-12" *ngFor="let member of movieCrew()?.crew">
                <div class="d-flex align-items-center p-2 rounded-3 hover-rise" style="background: rgba(255,255,255,0.05);">
                  <div class="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                       style="width: 40px; height: 40px;">
                    <i class="bi bi-gear-fill text-white"></i>
                  </div>
                  <div class="flex-grow-1">
                    <h6 class="mb-1 text-white">{{ member.name }}</h6>
                    <p class="small text-muted mb-0">{{ member.job }}</p>
                    <small class="text-primary">{{ member.department }}</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <ng-template #loadingCrew>
        <div class="row g-4">
          <div class="col-12">
            <div class="glass rounded-4 p-5 text-center fade-in-up animate-delay-4">
              <div class="loading-spinner mx-auto mb-3"></div>
              <h4 class="text-white">Loading Cast & Crew...</h4>
              <p class="text-muted">Fetching information from our database</p>
            </div>
          </div>
        </div>
      </ng-template>
    </ng-container>

    <ng-template #notfound>
      <div class="glass rounded-4 p-5 text-center fade-in-up">
        <i class="bi bi-film fs-1 text-muted mb-3"></i>
        <h3 class="text-white">Movie not found</h3>
        <p class="text-muted mb-4">The movie you're looking for doesn't exist in our database.</p>
        <a class="btn btn-primary" routerLink="/">
          <i class="bi bi-house me-2"></i>Back to Home
        </a>
      </div>
    </ng-template>
  `,
})
export class DetailsPage implements OnInit {
  protected readonly movie = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.movieService.getById(id);
  });

  protected readonly movieCrew = signal<MovieCrew | null>(null);
  protected readonly loadingCrew = signal(false);

  constructor(
    private readonly route: ActivatedRoute, 
    private readonly movieService: MovieService,
    private readonly movieCrewService: MovieCrewService,
    protected readonly userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadMovieCrew();
  }

  private async loadMovieCrew(): Promise<void> {
    const movie = this.movie();
    if (movie) {
      this.loadingCrew.set(true);
      try {
        const crew = await this.movieCrewService.getMovieCrew(movie.id);
        this.movieCrew.set(crew);
      } catch (error) {
        console.error('Failed to load movie crew:', error);
      } finally {
        this.loadingCrew.set(false);
      }
    }
  }

  protected isInWatchlist(): boolean {
    const movie = this.movie();
    return movie ? this.userService.isInWatchlist(movie.id) : false;
  }

  protected toggleWatchlist(): void {
    const movie = this.movie();
    if (movie) {
      if (this.isInWatchlist()) {
        this.userService.removeFromWatchlist(movie.id);
      } else {
        this.userService.addToWatchlist(movie.id);
      }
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


