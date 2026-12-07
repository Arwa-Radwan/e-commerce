import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { HomeService } from '../../core/auth/services/home.service';
import { IProduct } from '../../core/models/iproduct.interface';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import {AfterViewInit, CUSTOM_ELEMENTS_SCHEMA,ElementRef,  PLATFORM_ID, viewChild
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { register } from 'swiper/element/bundle';
import { AuthService } from '../../core/auth/services/auth.service';
import { CategoreisService } from '../../core/auth/services/categoreis.service';
import { ICategory } from '../../core/models/icategory.interface';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomeComponent implements OnInit{
  private readonly homeService = inject(HomeService)
  private readonly cartService =  inject(CartService)
  private readonly wishlistService =  inject(WishlistService)
  private readonly toaster = inject(ToastrService)
  private readonly translate = inject(TranslateService)
  private readonly authService = inject(AuthService)
  private readonly categoreisService = inject(CategoreisService)
  categoryData: WritableSignal<ICategory[]> = signal([])
  
   private readonly platformId = inject(PLATFORM_ID)
  swiperEl = viewChild<ElementRef>('swiper')
islogged = computed( ()=> this.authService.isLgeed())
 productList:WritableSignal<IProduct[]> = signal([])
  ngOnInit(): void {
    this.getAllProducts();
    this.getAllCategories();
  }
   ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return

    register()

    const el = this.swiperEl()?.nativeElement
    Object.assign(el, {
      loop: true,
      effect: 'fade',
      speed: 900,
      grabCursor: true,
      autoplay: { delay: 5000, disableOnInteraction: false },
      pagination: { clickable: true },
      navigation: true,
    })
    el.initialize()
  }

  getAllProducts():void{
    this.homeService.getAllProducts().subscribe({
      next: (res) => {
        this.productList.set(res.data)
        console.log(this.productList());
        
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

   getAllCategories():void{
    this.categoreisService.getAllCategories().subscribe({
      next: (res) => {
        this.categoryData.set(res.data)
        console.log(this.categoryData());
        
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  addProductToCart(productId: string):void{
    this.cartService.addProductToCart(productId).subscribe({
      next: (res) => {
        this.toaster.success(res.message , this.translate.instant('COMMON.CART'))
        console.log(res);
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
        this.toaster.success(res.message , this.translate.instant('COMMON.FAVORITE'))
        console.log(res);
              this.wishlistService.wishCounter.set(res.data.length);

      },
      error: (err) => {
        console.log(err);
      }
    })
  }


}
