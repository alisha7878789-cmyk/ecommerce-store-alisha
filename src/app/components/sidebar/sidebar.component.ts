import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="sidebar">
      <h2>Categories</h2>
      <ul>
        <li
          *ngFor="let category of productService.categories()"
          [class.active]="category === productService.selectedCategory()"
          (click)="selectCategory(category)"
        >
          {{ category }}
        </li>
      </ul>
    </nav>
  `,
  styles: [
    `
      .sidebar {
        width: 220px;
        flex-shrink: 0;
        background: #fff;
        border-right: 1px solid #e4e6eb;
        padding: 1.25rem 0.75rem;
        min-height: calc(100vh - 68px);
      }
      h2 {
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: #8a8f98;
        margin: 0 0 0.75rem 0.5rem;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      li {
        padding: 0.6rem 0.75rem;
        border-radius: 8px;
        cursor: pointer;
        font-size: 0.95rem;
        color: #1f2530;
        margin-bottom: 0.15rem;
      }
      li:hover {
        background: #f0f1f4;
      }
      li.active {
        background: #ff6f3c;
        color: #fff;
        font-weight: 600;
      }
      @media (max-width: 768px) {
        .sidebar {
          width: 100%;
          min-height: auto;
          border-right: none;
          border-bottom: 1px solid #e4e6eb;
        }
        ul {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }
      }
    `,
  ],
})
export class SidebarComponent {
  productService = inject(ProductService);

  selectCategory(category: string): void {
    this.productService.setCategory(category);
  }
}
