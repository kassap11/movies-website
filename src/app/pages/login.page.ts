import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-6 col-lg-4">
        <div class="scale-in">
          <form class="glass rounded-4 p-4 mt-4 fade-in-up" [formGroup]="form" (ngSubmit)="login()">
            <div class="text-center mb-4">
              <div class="pulse-red d-inline-block rounded-circle p-3 mb-3">
                <i class="bi bi-film fs-2 text-white"></i>
              </div>
              <h1 class="h3 mb-2">Welcome Back</h1>
              <p class="text-muted">Sign in to your account</p>
            </div>

            <div class="mb-3 slide-in-left animate-delay-1">
              <label class="form-label fw-semibold">
                <i class="bi bi-envelope me-2"></i>Email Address
              </label>
              <input 
                type="email" 
                class="form-control bg-dark text-white border-secondary" 
                formControlName="email" 
                placeholder="Enter your email"
                [class.is-invalid]="form.get('email')?.invalid && form.get('email')?.touched" />
              <div *ngIf="form.get('email')?.invalid && form.get('email')?.touched" class="invalid-feedback">
                Please enter a valid email address
              </div>
            </div>

            <div class="mb-4 slide-in-right animate-delay-2">
              <label class="form-label fw-semibold">
                <i class="bi bi-lock me-2"></i>Password
              </label>
              <input 
                type="password" 
                class="form-control bg-dark text-white border-secondary" 
                formControlName="password" 
                placeholder="Enter your password"
                [class.is-invalid]="form.get('password')?.invalid && form.get('password')?.touched" />
              <div *ngIf="form.get('password')?.invalid && form.get('password')?.touched" class="invalid-feedback">
                Password is required
              </div>
            </div>

            <div class="d-grid gap-2 fade-in-up animate-delay-3">
              <button 
                type="submit" 
                class="btn btn-primary btn-lg" 
                [disabled]="form.invalid || userService.loading()"
                [class.loading]="userService.loading()">
                <span *ngIf="userService.loading()" class="loading-spinner me-2"></span>
                <i *ngIf="!userService.loading()" class="bi bi-box-arrow-in-right me-2"></i>
                {{ userService.loading() ? 'Signing In...' : 'Sign In' }}
              </button>
            </div>

            <div class="mt-3 text-center">
              <small class="text-muted">
                <i class="bi bi-shield-check me-1"></i>
                Demo login - any email/password combination works
              </small>
            </div>

            <!-- Success Message -->
            <div *ngIf="loginSuccess" class="alert alert-success mt-3 fade-in-up animate-delay-4">
              <i class="bi bi-check-circle me-2"></i>
              Successfully signed in! Redirecting...
            </div>

            <!-- Error Message -->
            <div *ngIf="userService.userError()" class="alert alert-danger mt-3 fade-in-up animate-delay-4">
              <i class="bi bi-exclamation-triangle me-2"></i>
              {{ userService.userError() }}
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
})
export class LoginPage implements OnInit {
  protected loginSuccess = false;
  protected form!: FormGroup;

  constructor(
    private readonly fb: FormBuilder,
    protected readonly userService: UserService,
    private readonly router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(1)]],
    });
  }

  ngOnInit(): void {
    // Redirect if already logged in
    if (this.userService.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  protected async login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { email, password } = this.form.value;
    const success = await this.userService.login(email, password);

    if (success) {
      this.loginSuccess = true;
      // Redirect after a short delay to show success message
      setTimeout(() => {
        this.router.navigate(['/']);
      }, 1500);
    }
  }
}


