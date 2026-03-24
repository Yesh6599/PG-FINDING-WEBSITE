import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  credentials = { email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  onLogin(): void {
    if (!this.credentials.email || !this.credentials.password) {
      alert('Please enter both email and password');
      return;
    }

    this.auth.login(this.credentials).subscribe({
      next: (res) => {
        alert('Login successful!');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Login failed', err);
        alert('Login failed! Please check your credentials.');
      }
    });
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}