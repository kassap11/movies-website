import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { AboutPage } from './pages/about.page';
import { ContactPage } from './pages/contact.page';
import { LoginPage } from './pages/login.page';
import { DetailsPage } from './pages/details.page';
import { TeamPage } from './pages/team.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'about', component: AboutPage },
  { path: 'team', component: TeamPage },
  { path: 'contact', component: ContactPage },
  { path: 'login', component: LoginPage },
  { path: 'movie/:id', component: DetailsPage },
  { path: '**', redirectTo: '' } // Catch all route - redirect to home
];
