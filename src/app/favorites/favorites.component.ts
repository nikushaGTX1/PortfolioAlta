import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  oldPrice?: number;
}

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  favorites: Product[] = [];

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    const stored = localStorage.getItem('favorites');
    try {
      const parsed = stored ? JSON.parse(stored) : [];
      this.favorites = parsed.filter((p: any) => p && p.id && p.title && p.thumbnail);
    } catch {
      this.favorites = [];
    }
  }

  removeFromFavorites(id: number): void {
    this.favorites = this.favorites.filter(p => p.id !== id);
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }
}
