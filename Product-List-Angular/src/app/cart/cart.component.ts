import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../product';
import { CartService } from '../cart.service';
import { VisibilityService } from '../visibility.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  cartItems: { product: Product; quantity: number }[];
  totalPrice: number = 0;
  clicked: { [key: number]: boolean } = {};

  constructor(
    private cartService: CartService,
    private visibilityService: VisibilityService
  ) {
    this.cartItems = this.cartService.getCartItems();
  }

  calculateTotalPrice(): void {
    this.totalPrice = this.cartItems.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  }

  ngOnInit(): void {
    this.calculateTotalPrice();
    this.cartService.cartUpdated.subscribe(() => {
      this.cartItems = this.cartService.getCartItems();
      this.calculateTotalPrice();
    });
  }

  removeFromCart(product: Product): void {
    this.cartService.removeFromCart(product);
    this.calculateTotalPrice();

    if (!this.cartService.isProductInCart(product)) {
      this.clicked[product.id] = false;
      const target = document.querySelector(
        `[id="${product.id}"] .btn-add-to-cart`
      );
      if (target) {
        target.classList.remove('btn-add-to-cart-clicked');
        target
          .parentElement!.querySelector('img')!
          .style.removeProperty('outline');
      }
    }
  }

  get totalQuantity(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  confirmOrder(): void {
    this.visibilityService.setVisibility(true);
  }
}
