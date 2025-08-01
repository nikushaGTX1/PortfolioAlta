import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LaptopsService } from '../services/laptops.service';
import { HttpClient } from '@angular/common/http';

interface Product {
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
  oldPrice?: number;
  weight?: string; // Simulated
  comments?: string[]; // Simulated
}


@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  laptops: Product[] = [];
  favorites: Product[] = [];
  isShaking: { [id: number]: boolean } = {};

  constructor(
    private laptopsService: LaptopsService,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadFavorites();

    this.laptopsService.getLaptops().subscribe((res) => {
      this.laptops = res.products.map((p: any) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        thumbnail: p.thumbnail,
        oldPrice: p.price + 200,
        images: p.images || [p.thumbnail]
      }));
    });
  }

  onHeartClick(id: number, product: Product) {
    this.isShaking[id] = true;
    setTimeout(() => (this.isShaking[id] = false), 500);

    const existingIndex = this.favorites.findIndex(p => p.id === id);
    if (existingIndex === -1) {
      this.favorites.push(product);
    } else {
      this.favorites.splice(existingIndex, 1);
    }

    this.saveFavorites();
  }

  isFavorite(id: number): boolean {
    return this.favorites.some(p => p.id === id);
  }

  private saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }

  private loadFavorites() {
    const stored = localStorage.getItem('favorites');
    try {
      const parsed = stored ? JSON.parse(stored) : [];
      this.favorites = parsed.filter((p: any) => p && p.id && p.title && p.thumbnail);
    } catch {
      this.favorites = [];
    }
  }
}
