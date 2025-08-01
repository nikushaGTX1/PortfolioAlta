import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { MainComponent } from './main/main.component';
import { CategoriesComponent } from './categories/categories.component';
import { SmartphonesComponent } from './smartphones/smartphones.component';
import { PhoneDetailsComponent } from './phone-details/phone-details.component';
import { FavoritesComponent } from './favorites/favorites.component';

const routes: Routes = [
  { path: '', component: MainComponent },
  { path: 'product/:id', component: ProductDetailsComponent },

  // Dynamic category route with parameter
  { path: 'phones', component: SmartphonesComponent },
  {path: 'laptops', component : CategoriesComponent},

  { path: 'phones/:id', component: PhoneDetailsComponent },
  { path: 'favorites', component: FavoritesComponent },

  // Optional fallback route - redirects to home on unknown routes
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
