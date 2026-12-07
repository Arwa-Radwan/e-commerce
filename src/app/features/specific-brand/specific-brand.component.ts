import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BrandService } from '../../core/auth/services/brand.service';
import { IBrand } from '../../core/models/ibrand.interface';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../core/auth/services/auth.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-specific-brand',
  styleUrl: './specific-brand.component.css',
  templateUrl: './specific-brand.component.html',
})
export class SpecificBrandComponent implements OnInit {
  private readonly brandsService = inject(BrandService)
  private readonly route = inject(ActivatedRoute)
  private readonly cartService =  inject(CartService)
  private readonly wishlistService =  inject(WishlistService)
  private readonly toaster = inject(ToastrService)
  private readonly translate = inject(TranslateService)
  private readonly authService = inject(AuthService)

  islogged = computed( ()=> this.authService.isLgeed())

  
  isLoading: WritableSignal<boolean> = signal(true)
  brand: WritableSignal<any | null> = signal(null)
  brandProduct: WritableSignal<IBrand[]> = signal([])

  ngOnInit(): void {
    const brandId = this.route.snapshot.paramMap.get('id')
    if (brandId) {
      this.getSpecificBrands(brandId)
      this.getBrandProducts(brandId)
    }
  }

  getSpecificBrands(brandId: string): void {
    this.brandsService.getSpecificBrands(brandId).subscribe({
      next: (res) => this.brand.set(res.data),
      error: (err) => console.log(err)
    })
  }

  getBrandProducts(brandId: string): void {
  this.brandsService.getProductsByBrand(brandId).subscribe({
    next: (res) => {
      this.brandProduct.set(res.data)
      this.isLoading.set(false)
    },
    error: (err) => {
      console.log(err)
      this.isLoading.set(false)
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
}
