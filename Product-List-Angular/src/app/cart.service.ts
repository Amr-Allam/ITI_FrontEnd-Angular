import { Injectable, EventEmitter } from '@angular/core';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItems: { product: Product; quantity: number }[] = [];
  cartUpdated: EventEmitter<void> = new EventEmitter();

  isProductInCart(product: Product): boolean {
    return this.cartItems.some((item) => item.product.id === product.id);
  }

  addToCart(product: Product): void {
    const item = this.cartItems.find((item) => item.product.id === product.id);
    if (item) {
      item.quantity++;
    } else {
      this.cartItems.push({ product, quantity: 1 });
    }
    this.cartUpdated.emit();
  }

  getCartItems(): { product: Product; quantity: number }[] {
    return this.cartItems;
  }

  removeFromCart(product: Product): void {
    this.cartItems = this.cartItems.filter(
      (item) => item.product.id !== product.id
    );
    this.cartUpdated.emit();
  }

  getProductCount(product: Product): number {
    const item = this.cartItems.find((item) => item.product.id === product.id);
    return item ? item.quantity : 0;
  }

  incrementProduct(product: Product): void {
    const item = this.cartItems.find((item) => item.product.id === product.id);
    if (item) {
      item.quantity++; 
      this.cartUpdated.emit();
    }
  }

  decrementProduct(product: Product): void {
    const item = this.cartItems.find((item) => item.product.id === product.id);
    if (item) {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        this.removeFromCart(product); 
      }
      this.cartUpdated.emit();
    }
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartUpdated.emit();
  }
}
