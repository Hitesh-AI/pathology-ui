import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResultService {

  private baseUrl = `${environment.apiUrl}/results`;

  constructor(private http: HttpClient) { }

  submit(result: any) {
    return this.http.post(this.baseUrl, result);
  }
}
