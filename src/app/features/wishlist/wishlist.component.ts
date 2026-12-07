import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { IWishlist } from '../../core/models/iwishlist.interface';
import { TranslatePipe } from '@ngx-translate/core';


@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService)
  private readonly cartService = inject(CartService)
  wishlist: WritableSignal<IWishlist[]> = signal([])

  ngOnInit(): void {
    this.getLoggedUserWishlist()
  }

  getLoggedUserWishlist(): void {
    this.wishlistService.getUserLoggedWishlist().subscribe({
      next: (res) => {
        console.log(res);
        
        this.wishlist.set(res.data);                          
      this.wishlistService.wishCounter.set(res.count);
      },
      error: (err) => console.log(err)
    })
  }

  removeItem(productId: string): void {
    this.wishlistService.removeProductFromWishlist(productId).subscribe({
      next: () => this.getLoggedUserWishlist(),            
      error: (err) => console.log(err)
    })
  }
  addProductToCart(productId: string):void{
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
