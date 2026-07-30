import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ProductGridComponent } from './components/product-grid/product-grid.component';
import { ProductService } from './services/product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    SidebarComponent,
    ProductGridComponent,
  ],
  template: `
    <app-header (cartClicked)="cartOpen.set(!cartOpen())"></app-header>

    <div class="layout">
      <app-sidebar></app-sidebar>
      <main class="content">
        <app-product-grid></app-product-grid>
      </main>
    </div>

    <div class="cart-overlay" *ngIf="cartOpen()" (click)="cartOpen.set(false)">
      <aside class="cart-drawer" (click)="$event.stopPropagation()">
        <div class="cart-header">
          <h3>Your Cart</h3>
          <button class="close-btn" (click)="cartOpen.set(false)">✕</button>
        </div>

        <div *ngIf="productService.cart().length === 0" class="empty-cart">
          Your cart is empty.
        </div>

        <ul class="cart-list" *ngIf="productService.cart().length > 0">
          <li *ngFor="let item of productService.cart()">
            <span>{{ item.name }}</span>
            <span>\${{ item.price.toFixed(2) }}</span>
          </li>
        </ul>

        <div class="cart-total" *ngIf="productService.cart().length > 0">
          <strong>Total</strong>
          <strong>\${{ cartTotal().toFixed(2) }}</strong>
        </div>
      </aside>
    </div>
  `,
  styles: [
    `
      .layout {
        display: flex;
      }
      .content {
        flex: 1;
        padding: 1.5rem;
      }
      .cart-overlay {
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.35);
        display: flex;
        justify-content: flex-end;
        z-index: 20;
      }
      .cart-drawer {
        width: 320px;
        max-width: 85vw;
        background: #fff;
        height: 100%;
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
      }
      .cart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
      }
      .close-btn {
        background: none;
        border: none;
        font-size: 1.1rem;
      }
      .empty-cart {
        color: #8a8f98;
      }
      .cart-list {
        list-style: none;
        padding: 0;
        margin: 0;
        flex: 1;
        overflow-y: auto;
      }
      .cart-list li {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid #eee;
        font-size: 0.9rem;
      }
      .cart-total {
        display: flex;
        justify-content: space-between;
        padding-top: 0.75rem;
        border-top: 2px solid #1f2530;
      }
      @media (max-width: 768px) {
        .layout {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class AppComponent {
  productService = inject(ProductService);
  cartOpen = signal(false);

  cartTotal() {
    return this.productService
      .cart()
      .reduce((sum, item) => sum + item.price, 0);
  }
}
