import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loginUrl = 'http://localhost:5000/api/Login';     // Login API
  private registerUrl = 'http://localhost:5000/api/Auth/register'; // Signup API

  constructor(private http: HttpClient) {}

  login(credentials: any): Observable<any> {
    return this.http.post(this.loginUrl, credentials);
  }

  signup(data: any): Observable<any> {
    return this.http.post(this.registerUrl, data);
  }

  // Save token when login succeeds
  saveToken(token: string): void {
    localStorage.setItem('token', token);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Logout
  logout(): void {
    localStorage.removeItem('token');
  }
}



