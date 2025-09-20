import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="row g-4">
      <div class="col-12 col-lg-8">
        <form class="glass rounded-4 p-4" [formGroup]="form" (ngSubmit)="submit()">
          <h1 class="h4 mb-3">Contact</h1>
          <div class="mb-3">
            <label class="form-label">Name</label>
            <input class="form-control bg-dark text-white border-secondary" formControlName="name" />
          </div>
          <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" class="form-control bg-dark text-white border-secondary" formControlName="email" />
          </div>
          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea rows="4" class="form-control bg-dark text-white border-secondary" formControlName="message"></textarea>
          </div>
          <button class="btn btn-primary" [disabled]="form.invalid">Send</button>
          <span *ngIf="sent" class="ms-3 text-success">Thanks! I will get back to you.</span>
        </form>
      </div>
      <div class="col-12 col-lg-4">
        <div class="glass rounded-4 p-4">
          <h2 class="h6 text-secondary">Reach me</h2>
          <div><i class="bi bi-envelope me-2"></i>email@example.com</div>
          <div><i class="bi bi-github me-2"></i>github.com/yourhandle</div>
        </div>
      </div>
    </div>
  `,
})
export class ContactPage {
  protected sent = false;
  protected form!: FormGroup;

  constructor(private readonly fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required],
    });
  }

  protected submit() {
    if (this.form.invalid) return;
    this.sent = true;
    this.form.reset();
  }
}


