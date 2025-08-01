import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
thumbnails: any;
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = 'https://fakestoreapi.com/products';
  private electronicsUrl = `${this.baseUrl}/category/electronics`;

  constructor(private http: HttpClient) {}

  // Get all electronics
  getElectronics(): Observable<Product[]> {
    return this.http.get<Product[]>(this.electronicsUrl);
  }

  // Get a single product by ID
  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }
}
