import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { HomeService } from '../../core/auth/services/home.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../core/auth/services/auth.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { of, switchMap } from 'rxjs';

@Component({
  imports: [RouterLink, TranslatePipe],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  selector: 'app-product-details',
  styleUrl: './product-details.component.css',
  templateUrl: './product-details.component.html',
})
export class ProductDetailsComponent implements OnInit {
  private readonly homeService = inject(HomeService)
  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly wishlistService =  inject(WishlistService)
  private readonly cartService =  inject(CartService)
  private readonly toaster = inject(ToastrService)
  private readonly translate = inject(TranslateService)
  private readonly authService = inject(AuthService)
islogged = computed( ()=> this.authService.isLgeed())


  productId = signal('')
  prodData: WritableSignal<IProduct> = signal({} as IProduct)
  selectedImage = signal('')
  quantity = signal(1)
  isAddingToCart = signal(false)
  isInWishlist = computed(() => this.wishlistService.wishIds().includes(this.productId()))
  // authService: any;

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.productId.set(params.get('id') ?? '')
      this.quantity.set(1)
      this.getProductDetails()
    })
    if (this.islogged()) {
      this.loadWishlistIds()
    }
  }

  increase(): void {
    if (this.prodData().quantity > 0) {
      this.quantity.update((quantity) => Math.min(quantity + 1, this.prodData().quantity))
    }
  }

  decrease(): void {
    this.quantity.update((quantity) => Math.max(quantity - 1, 1))
  }

  private loadWishlistIds(): void {
    this.wishlistService.getUserLoggedWishlist().subscribe({
      next: (res) => {
        const products = Array.isArray(res.data) ? res.data : []
        this.wishlistService.wishIds.set(products.map((product: { id?: string; _id?: string }) => product.id ?? product._id ?? '').filter(Boolean))
      },
      error: (err) => console.log(err),
    })
  }

  getProductDetails(): void {
    this.homeService.getSpecificProducts(this.productId()).subscribe({
      next: (res) => {
        console.log(res);
        this.prodData.set(res.data)
        this.selectedImage.set(res.data.imageCover)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  addProductToWishlist(productId: string):void{
    if (!this.islogged()) {
      this.toaster.info(this.translate.instant('PRODUCT.LOGIN_TO_CONTINUE'))
      return
    }
    this.wishlistService.addProductToWishlist(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.toaster.success(this.translate.instant('PRODUCT.WISHLIST_SUCCESS'))
        this.wishlistService.wishCounter.set(res.data.length)
        this.wishlistService.wishIds.update((ids) => ids.includes(productId) ? ids : [...ids, productId])

      },
      error: (err) => {
        console.log(err);
        this.toaster.error(err.error?.message || this.translate.instant('COMMON.GENERIC_ERROR'))
      }
    })
  }
  addProductToCart(productId: string):void{
    if (!this.islogged()) {
      this.toaster.info(this.translate.instant('PRODUCT.LOGIN_TO_CONTINUE'))
      return
    }
    if (this.prodData().quantity === 0 || this.isAddingToCart()) return

    this.isAddingToCart.set(true)
    this.cartService.addProductToCart(productId).pipe(
      switchMap((res) => this.quantity() > 1
        ? this.cartService.updateCartQuantity(productId, this.quantity())
        : of(res)),
    ).subscribe({
      next: (res) => {
        console.log(res);
        this.toaster.success(this.translate.instant('PRODUCT.CART_SUCCESS'))
        this.cartService.cartCounter.set(res.numOfCartItems)
        this.isAddingToCart.set(false)
      },
      error: (err) => {
        console.log(err);
        this.toaster.error(err.error?.message || this.translate.instant('COMMON.GENERIC_ERROR'))
        this.isAddingToCart.set(false)
      }
    })
  }
}
