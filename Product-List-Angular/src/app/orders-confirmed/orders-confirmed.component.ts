import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../product';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-orders-confirmed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders-confirmed.component.html',
  styleUrl: './orders-confirmed.component.css',
})
export class OrdersConfirmedComponent implements OnInit {
  cartItems: { product: Product; quantity: number }[] = [];

  @Output() orderReset = new EventEmitter<void>();

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
  }

  get totalOrderPrice(): number {
    return this.cartItems.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  }

  resetOrder(): void {
    this.cartService.clearCart();
    this.cartItems = [];
    this.orderReset.emit();
  }
}
