import { Component, computed, inject, signal, WritableSignal } from '@angular/core';
import { HomeService } from '../../core/auth/services/home.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../core/auth/services/auth.service';
import {NgxPaginationModule} from 'ngx-pagination';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
@Component({
  imports: [RouterLink,NgxPaginationModule, TranslatePipe],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent {
    private readonly homeService = inject(HomeService)
    private readonly cartService =  inject(CartService)
    private readonly wishlistService =  inject(WishlistService)
    private readonly toaster = inject(ToastrService)
    private readonly translate = inject(TranslateService)
    private readonly authService = inject(AuthService)

    islogged = computed( ()=> this.authService.isLgeed())

    pageNumber = signal(0)
    currentPage = signal(1)
    totalItems = signal(0)
 productCard:WritableSignal<IProduct[]> = signal([])
  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(pageNumber: number = 1):void{
    this.homeService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.productCard.set(res.data)
        console.log(this.productCard());
        
        this.pageNumber.set(res.metadata.limit)
        this.currentPage.set(res.metadata.currentPage)
        this.totalItems.set(res.results)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  addProductToCart(productId: string):void{
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toaster.success(res.message , this.translate.instant('COMMON.CART'))
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  addProductToWishlist(productId: string):void{
    this.wishlistService.addProductToWishlist(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toaster.success(res.message , this.translate.instant('COMMON.FAVORITE'))
              this.wishlistService.wishCounter.set(res.data.length);

      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  pageChanged(e:any):void{
    this.getAllProducts(e)
  }
}
