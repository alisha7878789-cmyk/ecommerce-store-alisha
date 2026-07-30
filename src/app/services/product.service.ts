import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product.model';
import { PRODUCTS } from '../data/products.data';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly allProducts = signal<Product[]>(PRODUCTS);

  readonly selectedCategory = signal<string>('All');
  readonly searchTerm = signal<string>('');
  readonly cart = signal<Product[]>([]);

  readonly categories = computed(() => {
    const cats = new Set(this.allProducts().map((p) => p.category));
    return ['All', ...Array.from(cats).sort()];
  });

  readonly filteredProducts = computed(() => {
    const category = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();

    return this.allProducts().filter((p) => {
      const matchesCategory = category === 'All' || p.category === category;
      const matchesSearch =
        term.length === 0 ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  });

  readonly cartCount = computed(() => this.cart().length);

  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
    // Searching resets the category filter so results span all categories
    this.selectedCategory.set('All');
  }

  addToCart(product: Product): void {
    this.cart.update((items) => [...items, product]);
  }
}
