import { Component, computed, inject, OnInit, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ICart } from '../../core/models/icart.interface';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly pLATFORMID = inject(PLATFORM_ID)
  cartData: WritableSignal<ICart> = signal({ products: [], totalCartPrice: 0 } as unknown as ICart);

  ngOnInit(): void {
    this.getLoggedUserData();
  }

    shippingPrice = computed(() => {
    const subtotal = this.cartData().totalCartPrice;
    return subtotal === 0 || subtotal >= 500 ? 0 : 50;
  });
  total = computed(() => this.cartData().totalCartPrice + this.shippingPrice());

  private setCart(data: any): void {
    this.cartData.set({
      ...data,
      products: data?.products ?? [],
      totalCartPrice: data?.totalCartPrice ?? 0,
    } as ICart);
  }

  getLoggedUserData(): void {
    this.cartService.getLoggedUserData().subscribe({
      next: (res) => {
        console.log(res);
        this.setCart(res.data);
        this.cartService.cartCounter.set(res.numOfCartItems)

      },
      error: (err) => console.log(err),
    });
  }

  removeItemFromCart(productId: string): void {
    this.cartService.removeProductFromCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.setCart(res.data);
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => console.log(err),
    });
  }

  clearCart(): void {
    this.cartService.clearUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.setCart(null);
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => console.log(err),
    });
  }

  updateCart(productId: string, count: number): void {
    if (count < 1) {
      this.removeItemFromCart(productId);
      return;
    }
    this.cartService.updateCartQuantity(productId, count).subscribe({
      next: (res) => {
        console.log(res);
        this.setCart(res.data);
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => console.log(err),
    });
  }
}
