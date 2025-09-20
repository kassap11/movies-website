import { Component, signal, OnInit, computed } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from './services/user.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('moviess');
  protected readonly year = new Date().getFullYear();
  protected readonly user = computed(() => this.userService.user());
  protected readonly isLoggedIn = computed(() => this.userService.isLoggedIn());

  constructor(private readonly userService: UserService) {}

  ngOnInit(): void {
    // Initialize user from session on app start
    this.userService.updateLastActivity();
  }

  protected logout(): void {
    this.userService.logout();
  }
}
