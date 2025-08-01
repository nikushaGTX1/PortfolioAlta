import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Product {
oldPrice: any;
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

@Component({
  selector: 'app-phone-details',
  templateUrl: './phone-details.component.html',
  styleUrls: ['./phone-details.component.css']
})
export class PhoneDetailsComponent implements OnInit {
  product?: Product;
  selectedImage?: string;
  private apiUrl = 'https://dummyjson.com/products/';

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.http.get<Product>(this.apiUrl + id).subscribe({
        next: data => {
          this.product = data;
          this.selectedImage = data.thumbnail;
        },
        error: err => {
          console.error('Error loading product:', err);
        }
      });
    } else {
      console.warn('No product id provided');
    }
  }

  selectImage(imgUrl: string) {
    this.selectedImage = imgUrl;
  }
}
