import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header class="header">
      <div class="brand">
        <span class="logo">AB</span>
        <h1>Alisha Balouch Store</h1>
      </div>

      <div class="search-wrap">
        <input
          type="text"
          class="search-input"
          placeholder="Search products..."
          [ngModel]="productService.searchTerm()"
          (ngModelChange)="onSearch($event)"
        />
      </div>

      <button class="cart-btn" (click)="cartClicked.emit()">
        🛒 Cart
        <span class="cart-badge" *ngIf="productService.cartCount() > 0">{{
          productService.cartCount()
        }}</span>
      </button>
    </header>
  `,
  styles: [
    `
      .header {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        padding: 0.85rem 1.5rem;
        background: #1f2530;
        color: #fff;
        position: sticky;
        top: 0;
        z-index: 10;
      }
      .brand {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        flex-shrink: 0;
      }
      .logo {
        background: #ff6f3c;
        color: #fff;
        font-weight: 700;
        border-radius: 8px;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.9rem;
      }
      h1 {
        font-size: 1.15rem;
        margin: 0;
        font-weight: 600;
        white-space: nowrap;
      }
      .search-wrap {
        flex: 1;
        max-width: 480px;
      }
      .search-input {
        width: 100%;
        padding: 0.55rem 0.9rem;
        border-radius: 20px;
        border: none;
        outline: none;
        font-size: 0.95rem;
      }
      .cart-btn {
        background: #ff6f3c;
        color: #fff;
        border: none;
        padding: 0.55rem 1.1rem;
        border-radius: 20px;
        font-weight: 600;
        font-size: 0.9rem;
        position: relative;
        flex-shrink: 0;
      }
      .cart-badge {
        position: absolute;
        top: -6px;
        right: -6px;
        background: #fff;
        color: #ff6f3c;
        border-radius: 50%;
        font-size: 0.7rem;
        width: 18px;
        height: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
      }
      @media (max-width: 640px) {
        .header {
          flex-wrap: wrap;
        }
        .search-wrap {
          order: 3;
          max-width: none;
          width: 100%;
        }
      }
    `,
  ],
})
export class HeaderComponent {
  productService = inject(ProductService);
  @Output() cartClicked = new EventEmitter<void>();

  onSearch(term: string): void {
    this.productService.setSearchTerm(term);
  }
}
