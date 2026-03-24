import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PgListComponent } from './components/pg-list/pg-list.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';
import { OwnerDashboardComponent } from './components/owner-dashboard/owner-dashboard.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'pg-list', component: PgListComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  {path: 'owner-dashboard', component: OwnerDashboardComponent },
  { path: '**', redirectTo: '' }  // fallback to home
];
