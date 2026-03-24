import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PG {
  id: number;
  name: string;
  address: string;
  city: string;
  type: string;
}

@Injectable({
  providedIn: 'root'
})
export class PGService {   // <-- Make sure this is exported correctly!
  private apiUrl = 'http://localhost:5000/api/PG';  // Your API URL

  constructor(private http: HttpClient) {}

  getPGs(): Observable<PG[]> {
    return this.http.get<PG[]>(this.apiUrl);
  }
}
