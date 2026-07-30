import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div class="image-wrap">
        <img [src]="product.imageUrl" [alt]="product.name" loading="lazy" />
        <span class="stock-badge" [class.out]="!product.inStock">
          {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
        </span>
      </div>
      <div class="card-body">
        <span class="category">{{ product.category }}</span>
        <h3>{{ product.name }}</h3>
        <p class="description">{{ product.description }}</p>
        <div class="footer">
          <span class="price">\${{ product.price.toFixed(2) }}</span>
          <button
            [disabled]="!product.inStock"
            (click)="addToCart.emit(product)"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .card {
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
        display: flex;
        flex-direction: column;
        transition: transform 0.15s ease, box-shadow 0.15s ease;
      }
      .card:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
      }
      .image-wrap {
        position: relative;
        width: 100%;
        aspect-ratio: 4 / 3;
        background: #f0f1f4;
      }
      .image-wrap img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .stock-badge {
        position: absolute;
        top: 10px;
        left: 10px;
        background: #2ecc71;
        color: #fff;
        font-size: 0.7rem;
        font-weight: 600;
        padding: 0.25rem 0.6rem;
        border-radius: 12px;
      }
      .stock-badge.out {
        background: #e74c3c;
      }
      .card-body {
        padding: 0.9rem 1rem 1rem;
        display: flex;
        flex-direction: column;
        flex: 1;
      }
      .category {
        font-size: 0.7rem;
        text-transform: uppercase;
        color: #8a8f98;
        letter-spacing: 0.04em;
      }
      h3 {
        margin: 0.25rem 0 0.4rem;
        font-size: 1.02rem;
      }
      .description {
        font-size: 0.85rem;
        color: #5a6070;
        margin: 0 0 0.9rem;
        flex: 1;
      }
      .footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .price {
        font-weight: 700;
        font-size: 1.05rem;
        color: #1f2530;
      }
      button {
        background: #ff6f3c;
        color: #fff;
        border: none;
        padding: 0.45rem 0.85rem;
        border-radius: 8px;
        font-size: 0.82rem;
        font-weight: 600;
      }
      button:disabled {
        background: #c9cdd6;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();
}
