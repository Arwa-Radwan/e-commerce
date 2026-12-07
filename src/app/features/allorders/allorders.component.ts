import { DatePipe, isPlatformBrowser } from '@angular/common';
import { Component, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';

import { RouterLink } from '@angular/router';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { IOrders } from '../../core/models/iorders.interface';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, DatePipe, TranslatePipe],
  selector: 'app-allorders',
  styleUrl: './allorders.component.css',
  templateUrl: './allorders.component.html',
})
export class AllordersComponent implements OnInit {
  private readonly cartService = inject(CartService)
  private readonly platformId = inject(PLATFORM_ID)

  orders: WritableSignal<IOrders[]> = signal([])

 ngOnInit(): void {
  this.cartService.loadCartCount()
  if (isPlatformBrowser(this.platformId)) {
    const userId = this.getUserIdFromToken();
    if (userId) {
      this.getUserOrders(userId);
    }
  }
}

private getUserIdFromToken(): string | null {
  const token = localStorage.getItem('ecommToken');
  if (!token) return null;
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload)).id;
  } catch {
    return null;
  }
}


  getUserOrders(userId: string): void {
    this.cartService.getUserOrders(userId).subscribe({
      next: (res) => {
        console.log(res);
        this.orders.set(res)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
