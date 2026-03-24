import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [CommonModule, FormsModule]
})
export class HomeComponent {
  selectedCity: string = ''; 
  
  constructor(private router: Router) {}

searchPGs() {
  this.router.navigate(['/pg-list'], { queryParams: { city: this.selectedCity } });
}

navigateToCity(city: string) {
  this.router.navigate(['/pg-list'], { queryParams: { city } });
}
}