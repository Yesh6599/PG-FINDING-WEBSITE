import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pg-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pg-list.component.html',
  styleUrls: ['./pg-list.component.css']
})
export class PgListComponent implements OnInit {
  pgs: any[] = [];
  filteredPGs: any[] = [];
  cities: string[] = [];
  selectedCity: string = '';
  maxPrice: number = 0;
  selectedType: string = '';
  searchQuery: string = '';  // For search filter

  // Booking modal fields
  selectedPG: any = null;
  bookingName: string = '';
  bookingContact: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:5000/api/PG').subscribe((data) => {
      this.pgs = data;
      this.filteredPGs = data;

      // Extract unique cities dynamically
      this.cities = [...new Set(data.map(pg => pg.city))];
    });
  }

  // Filtering logic (city, price, type, search)
  applyFilters() {
    this.filteredPGs = this.pgs.filter(pg => {
      return (
        (!this.selectedCity || pg.city === this.selectedCity) &&
        (!this.maxPrice || pg.price <= this.maxPrice) &&
        (!this.selectedType || pg.type.toLowerCase() === this.selectedType.toLowerCase()) &&
        (!this.searchQuery || pg.name.toLowerCase().includes(this.searchQuery.toLowerCase()))
      );
    });
  }

  // Booking Modal Logic
  openBooking(pg: any) {
    this.selectedPG = pg;
    const modal = document.getElementById('bookingModal');
    if (modal) {
      const bootstrapModal = new (window as any).bootstrap.Modal(modal);
      bootstrapModal.show();
    }
  }

  confirmBooking() {
    if (!this.bookingName || !this.bookingContact) {
      alert('Please fill all fields');
      return;
    }
    alert(`Booking confirmed for ${this.selectedPG.name}!`);
    this.bookingName = '';
    this.bookingContact = '';
    this.selectedPG = null;

    const modal = document.getElementById('bookingModal');
    if (modal) {
      const bootstrapModal = (window as any).bootstrap.Modal.getInstance(modal);
      bootstrapModal.hide();
    }
  }
}