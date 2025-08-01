import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Product } from '../services/product.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit {
  product!: Product & { oldPrice: number };
  selectedImage?: string;
  private apiUrl = 'https://fakestoreapi.com/products/';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get<Product>(this.apiUrl + id).subscribe({
        next: (data) => {
          this.product = {
            ...data,
            oldPrice: data.price + 150
          };
          this.selectedImage = data.image;
        },
        error: (err) => {
          console.error('Failed to load product', err);
          // Optionally show an error message or redirect
        }
      });
    } else {
      // Handle no id case - maybe redirect or show message
      console.warn('No product ID provided in route');
    }
  }
}
