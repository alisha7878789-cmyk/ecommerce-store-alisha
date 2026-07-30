import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <div class="grid-header">
      <h2>
        {{
          productService.searchTerm()
            ? 'Search results for "' + productService.searchTerm() + '"'
            : productService.selectedCategory()
        }}
      </h2>
      <span class="count"
        >{{ productService.filteredProducts().length }} product(s)</span
      >
    </div>

    <div class="grid" *ngIf="productService.filteredProducts().length > 0">
      <app-product-card
        *ngFor="let product of productService.filteredProducts()"
        [product]="product"
        (addToCart)="onAddToCart($event)"
      ></app-product-card>
    </div>

    <div class="empty" *ngIf="productService.filteredProducts().length === 0">
      <p>No products found. Try a different search or category.</p>
    </div>
  `,
  styles: [
    `
      .grid-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 1rem;
      }
      h2 {
        margin: 0;
        font-size: 1.2rem;
        text-transform: capitalize;
      }
      .count {
        font-size: 0.85rem;
        color: #8a8f98;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 1.25rem;
      }
      .empty {
        padding: 3rem 0;
        text-align: center;
        color: #8a8f98;
      }
    `,
  ],
})
export class ProductGridComponent {
  productService = inject(ProductService);

  onAddToCart(product: Product): void {
    this.productService.addToCart(product);
  }
}
