import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../products.service';
import { Product } from '../product';
import { HttpClientModule } from '@angular/common/http';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-desserts',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './desserts.component.html',
  styleUrl: './desserts.component.css',
})
export class DessertsComponent implements OnInit {
  products: Product[] = [];
  hovered: { [key: number]: boolean } = {};
  clicked: { [key: number]: boolean } = {};

  constructor(
    private productsService: ProductsService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.cartService.cartUpdated.subscribe(() => {});
  }

  loadProducts(): void {
    this.productsService.getProducts().subscribe(
      (data) => {
        this.products = data.products;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }

  onAddToCart(product: Product, event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement;
    this.clicked[product.id] = true;

    target.classList.add('btn-add-to-cart-clicked');
    target
      .parentElement!.querySelector('img')!
      .style.setProperty('outline', '3px solid var(--Red)');

    if (!this.cartService.isProductInCart(product)) {
      this.cartService.addToCart(product);
      console.log('Product added to cart:', product);
    }
  }

  setHover(productId: number, isHovered: boolean): void {
    this.hovered[productId] = isHovered;
  }

  isInCart(product: Product): boolean {
    return this.cartService.isProductInCart(product);
  }

  getProductCount(product: Product): number {
    return this.cartService.getProductCount(product);
  }

  decrement(product: Product): void {
    this.cartService.decrementProduct(product);

    if (!this.cartService.isProductInCart(product)) {
      this.clicked[product.id] = false;
      const target = document.querySelector(
        `[id="${product.id}"] .btn-add-to-cart`
      );
      if (target) {
        target
          .parentElement!.querySelector('img')!
          .style.removeProperty('outline');
      }
    }
  }

  increment(product: Product): void {
    this.cartService.incrementProduct(product);
  }

  resetStyles(): void {
    this.products.forEach((product) => {
      const target = document.querySelector(
        `[id="${product.id}"] .btn-add-to-cart`
      );
      if (target) {
        target.classList.remove('btn-add-to-cart-clicked');
        target
          .parentElement!.querySelector('img')!
          .style.removeProperty('outline');
      }
    });
  }
}
