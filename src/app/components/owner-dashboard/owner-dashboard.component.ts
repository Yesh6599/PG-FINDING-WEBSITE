import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-owner-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './owner-dashboard.component.html',
  styleUrls: ['./owner-dashboard.component.css']
})
export class OwnerDashboardComponent implements OnInit {
  pgs: any[] = [];
  newPG: any = { name: '', address: '', city: '', price: 0, type: 'Boys' };
  showForm = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchPGs();
  }

  fetchPGs() {
    this.http.get<any[]>('http://localhost:5000/api/PG').subscribe(data => {
      this.pgs = data;
    });
  }

  addPG() {
    this.http.post('http://localhost:5000/api/PG', this.newPG).subscribe(() => {
      this.fetchPGs();
      this.newPG = { name: '', address: '', city: '', price: 0, type: 'Boys' };
      this.showForm = false;
    });
  }
  
  deletePG(id: number) {
    this.http.delete(`http://localhost:5000/api/PG/${id}`).subscribe(() => {
      this.fetchPGs();
    });
  }

  // NEW: Update price for a PG
  updatePrice(pg: any) {
    const newPrice = prompt(`Enter new price for ${pg.name}:`, pg.price);
    if (newPrice !== null && !isNaN(Number(newPrice))) {
      const updatedPG = { ...pg, price: Number(newPrice) };
      this.http.put(`http://localhost:5000/api/PG/${pg.id}`, updatedPG).subscribe(() => {
        alert('Price updated successfully!');
        this.fetchPGs();
      });
    }
  }
}

