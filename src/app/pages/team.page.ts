import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TeamService, TeamMember } from '../services/team.service';

@Component({
  selector: 'app-team-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="mb-5 fade-in-up">
      <div class="glass rounded-4 p-5 text-center">
        <div class="pulse-red d-inline-block rounded-circle p-4 mb-4">
          <i class="bi bi-people fs-1 text-white"></i>
        </div>
        <h1 class="display-4 fw-bold text-white mb-3">Meet Our Team</h1>
        <p class="lead text-muted mb-4">
          The talented developers behind Moviess. We're passionate about creating amazing movie experiences.
        </p>
        <div class="row justify-content-center">
          <div class="col-md-8">
            <div class="d-flex justify-content-center gap-4 flex-wrap">
              <div class="text-center" *ngFor="let stat of teamStats">
                <div class="h3 text-primary fw-bold">{{ stat.value }}</div>
                <div class="small text-muted">{{ stat.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Members Grid -->
    <section class="mb-5">
      <div class="row g-4">
        <div class="col-12 col-md-6 col-lg-4" 
             *ngFor="let member of teamMembers; let i = index">
          <div class="card card-dark h-100 hover-rise fade-in-up"
               [style.animation-delay]="(i * 0.1) + 's'">
            
            <!-- Member Info -->
            <div class="card-body d-flex flex-column">
              <div class="text-center mb-3">
                <div class="bg-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                     style="width: 80px; height: 80px;">
                  <i class="bi bi-person-fill fs-1 text-white"></i>
                </div>
                <span class="badge bg-primary mb-2">
                  <i class="bi bi-star-fill me-1"></i>Team Member
                </span>
              </div>
              
              <h3 class="h5 text-white mb-2 text-center">{{ member.name }}</h3>
              <p class="text-primary fw-semibold mb-3 text-center">{{ member.role }}</p>
              <p class="text-muted small flex-grow-1 mb-3">{{ member.description }}</p>
              
              <!-- Skills -->
              <div class="mb-3">
                <h6 class="small text-white mb-2">Skills:</h6>
                <div class="d-flex flex-wrap gap-1">
                  <span class="badge bg-secondary small" *ngFor="let skill of member.skills">
                    {{ skill }}
                  </span>
                </div>
              </div>

              <!-- Social Links -->
              <div class="d-flex gap-2 justify-content-center" *ngIf="member.social">
                <a [href]="'https://github.com/' + member.social.github" 
                   target="_blank" 
                   rel="noopener"
                   class="btn btn-sm btn-outline-light"
                   *ngIf="member.social.github">
                  <i class="bi bi-github"></i>
                </a>
                <a [href]="'https://linkedin.com/in/' + member.social.linkedin" 
                   target="_blank" 
                   rel="noopener"
                   class="btn btn-sm btn-outline-light"
                   *ngIf="member.social.linkedin">
                  <i class="bi bi-linkedin"></i>
                </a>
                <a [href]="'mailto:' + member.social.email" 
                   class="btn btn-sm btn-outline-light"
                   *ngIf="member.social.email">
                  <i class="bi bi-envelope"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Stats Section -->
    <section class="mb-5">
      <div class="glass rounded-4 p-4 fade-in-up animate-delay-4">
        <h2 class="h4 text-white mb-4 text-center">Our Expertise</h2>
        <div class="row g-4">
          <div class="col-6 col-md-3 text-center">
            <div class="p-3 rounded-3" style="background: rgba(220, 38, 38, 0.1);">
              <i class="bi bi-code-slash fs-2 text-primary mb-2"></i>
              <div class="h5 text-white fw-bold">{{ teamStats.totalMembers }}</div>
              <div class="small text-muted">Team Members</div>
            </div>
          </div>
          <div class="col-6 col-md-3 text-center">
            <div class="p-3 rounded-3" style="background: rgba(220, 38, 38, 0.1);">
              <i class="bi bi-tools fs-2 text-primary mb-2"></i>
              <div class="h5 text-white fw-bold">{{ uniqueSkills.length }}</div>
              <div class="small text-muted">Technologies</div>
            </div>
          </div>
          <div class="col-6 col-md-3 text-center">
            <div class="p-3 rounded-3" style="background: rgba(220, 38, 38, 0.1);">
              <i class="bi bi-award fs-2 text-primary mb-2"></i>
              <div class="h5 text-white fw-bold">{{ teamStats.roles.length }}</div>
              <div class="small text-muted">Specializations</div>
            </div>
          </div>
          <div class="col-6 col-md-3 text-center">
            <div class="p-3 rounded-3" style="background: rgba(220, 38, 38, 0.1);">
              <i class="bi bi-heart fs-2 text-primary mb-2"></i>
              <div class="h5 text-white fw-bold">100%</div>
              <div class="small text-muted">Passion</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="mb-5">
      <div class="glass rounded-4 p-5 text-center fade-in-up animate-delay-5">
        <h2 class="h3 text-white mb-3">Want to Work With Us?</h2>
        <p class="text-muted mb-4">
          We're always looking for talented developers to join our team. 
          Get in touch if you're passionate about movies and technology!
        </p>
        <div class="d-flex gap-3 justify-content-center flex-wrap">
          <a class="btn btn-primary" routerLink="/contact">
            <i class="bi bi-envelope me-2"></i>Contact Us
          </a>
          <a class="btn btn-outline-light" href="mailto:team@moviess.com">
            <i class="bi bi-send me-2"></i>Email Team
          </a>
        </div>
      </div>
    </section>
  `,
})
export class TeamPage implements OnInit {
  protected teamMembers: TeamMember[] = [];
  protected teamStats: any = {};
  protected uniqueSkills: string[] = [];

  constructor(private readonly teamService: TeamService) {}

  ngOnInit(): void {
    this.loadTeamData();
  }

  private loadTeamData(): void {
    this.teamMembers = this.teamService.getAllTeamMembers();
    this.teamStats = this.teamService.getTeamStats();
    this.uniqueSkills = this.teamStats.skills;
  }

}
