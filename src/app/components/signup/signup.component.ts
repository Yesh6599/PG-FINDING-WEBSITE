import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  model = { fullName: '', email: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  signup() {
    this.auth.signup(this.model).subscribe({
      next: () => {
        alert('Signup successful!');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        const errorMessage =
          err.error && typeof err.error === 'string'
            ? err.error
            : 'Signup failed. Please try again.';
        alert(errorMessage);
      }
    });
  }
  goToLogin() {
    this.router.navigate(['/login']);
  }
}
