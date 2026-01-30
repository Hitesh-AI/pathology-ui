import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private baseUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) { }

  create(order: any) {
    return this.http.post(this.baseUrl, order);
  }

  getToday() {
    return this.http.get<any[]>(`${this.baseUrl}/today`);
  }
}
