import { Component, OnInit } from '@angular/core';
import { SmartPhonesService } from '../services/smartphones.service';

interface Product {
  title: string;
  thumbnail: string;
  price: number;
  oldPrice?: number;
}

@Component({
  selector: 'app-smartphones',
  templateUrl: './smartphones.component.html',
  styleUrls: ['./smartphones.component.css'] // ✅ fixed typo: 'styleUrl' ➜ 'styleUrls'
})
export class SmartphonesComponent implements OnInit {
  phones: Product[] = [];

  constructor(private smartphonesService: SmartPhonesService) {}

  ngOnInit(): void {
    this.smartphonesService.getLaptops().subscribe({
      next: (res) => {
        // Optional: simulate old price
        this.phones = res.products.map((product: any) => ({
          title: product.title,
          thumbnail: product.thumbnail,
          price: product.price,
          oldPrice: product.price + 150 // simulate discount
        }));
        console.log(this.phones);
      },
      error: (err) => {
        console.error('Failed to load smartphones:', err);
      }
    });
  }
}
