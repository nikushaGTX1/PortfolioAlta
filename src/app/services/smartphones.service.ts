import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SmartPhonesService {
  private apiUrl = 'https://dummyjson.com/products/category/smartphones';

  constructor(private http: HttpClient) {}

  getLaptops(): Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
