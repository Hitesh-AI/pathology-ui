import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TestService {

  private baseUrl = `${environment.apiUrl}/tests`;

  constructor(private http: HttpClient) { }

  getAll(search?: string) {
    return this.http.get<any[]>(this.baseUrl, {
      params: search ? { search } : {}
    });
  }

  create(test: any) {
    return this.http.post(this.baseUrl, test);
  }
}
