import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TeamService } from '../services/team.service';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="mb-5 fade-in-up">
      <div class="glass rounded-4 p-5 text-center">
        <div class="pulse-red d-inline-block rounded-circle p-4 mb-4">
          <i class="bi bi-film fs-1 text-white"></i>
        </div>
        <h1 class="display-4 fw-bold text-white mb-3">About Moviess</h1>
        <p class="lead text-muted mb-4">
          Your ultimate destination for discovering and exploring amazing movies with a team of passionate developers.
        </p>
      </div>
    </section>

    <!-- Project Info -->
    <section class="mb-5">
      <div class="glass rounded-4 p-4 fade-in-up animate-delay-1">
        <h2 class="h4 text-white mb-3">Our Mission</h2>
        <p class="text-white-50 mb-3">
          Moviess is a modern movie discovery platform built with cutting-edge web technologies. 
          We believe in creating beautiful, intuitive experiences that help movie enthusiasts 
          discover their next favorite film.
        </p>
        <p class="text-white-50 mb-3">
          Our platform features a stunning dark red cinematic theme, smooth animations, 
          and persistent user sessions to provide a premium movie browsing experience.
        </p>
        <div class="d-flex flex-wrap gap-2">
          <span class="badge bg-primary">Angular 20</span>
          <span class="badge bg-secondary">TypeScript</span>
          <span class="badge bg-success">Bootstrap 5</span>
          <span class="badge bg-warning text-dark">CSS Animations</span>
          <span class="badge bg-info">Responsive Design</span>
        </div>
      </div>
    </section>

    <!-- Team Preview -->
    <section class="mb-5">
      <div class="glass rounded-4 p-4 fade-in-up animate-delay-3">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="h4 text-white mb-0">Meet Our Team</h2>
          <a class="btn btn-outline-light btn-sm" routerLink="/team">
            <i class="bi bi-people me-2"></i>View Full Team
          </a>
        </div>
        <div class="row g-3">
          <div class="col-6 col-md-3" *ngFor="let member of teamMembers.slice(0, 4)">
            <div class="text-center">
              <div class="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-2" 
                   style="width: 60px; height: 60px;">
                <i class="bi bi-person-fill text-white"></i>
              </div>
              <h6 class="small text-white mb-1">{{ member.name }}</h6>
              <p class="small text-muted">{{ member.role.split('&')[0] }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- Contact Info -->
    <section class="mb-5">
      <div class="glass rounded-4 p-4 fade-in-up animate-delay-5">
        <h2 class="h4 text-white mb-3">Get In Touch</h2>
        <p class="text-muted mb-3">
          Have questions about our project or want to collaborate? We'd love to hear from you!
        </p>
        <div class="d-flex flex-wrap gap-3">
          <a class="btn btn-primary" routerLink="/contact">
            <i class="bi bi-envelope me-2"></i>Contact Us
          </a>
          <a class="btn btn-outline-light" href="mailto:team@moviess.com">
            <i class="bi bi-send me-2"></i>Email Team
          </a>
          <a class="btn btn-outline-light" routerLink="/team">
            <i class="bi bi-people me-2"></i>Meet the Team
          </a>
        </div>
      </div>
    </section>
  `,
})
export class AboutPage {
  protected teamMembers: any[] = [];
  protected teamStats: any = {};

  constructor(private readonly teamService: TeamService) {
    this.teamMembers = this.teamService.getAllTeamMembers();
    this.teamStats = this.teamService.getTeamStats();
  }

}


