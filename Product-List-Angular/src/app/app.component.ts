import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { DessertsComponent } from './desserts/desserts.component';
import { CartComponent } from './cart/cart.component';
import { OrdersConfirmedComponent } from './orders-confirmed/orders-confirmed.component';
import { VisibilityService } from './visibility.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HttpClientModule,
    CommonModule,
    DessertsComponent,
    CartComponent,
    OrdersConfirmedComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  isConfirmedVisible: boolean = false;

  @ViewChild(DessertsComponent) dessertsComponent!: DessertsComponent;

  constructor(private visibilityService: VisibilityService) {}

  ngOnInit(): void {
    this.visibilityService.visibilityChanged.subscribe((isVisible) => {
      this.isConfirmedVisible = isVisible;
    });
  }

  handleOrderReset(): void {
    this.dessertsComponent.resetStyles();
    this.isConfirmedVisible = false;
  }
}
