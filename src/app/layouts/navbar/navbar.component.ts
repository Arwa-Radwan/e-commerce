import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../core/auth/services/auth.service';
import { WishlistService } from '../../core/auth/services/wishlist.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CustomTranslationService } from '../../core/services/customTranslation/custom-translation.service';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  private readonly cartService = inject(CartService)
  private readonly router = inject(Router)
  private readonly spinner = inject(NgxSpinnerService)
  private readonly authService = inject(AuthService) 
   private readonly wishlistService = inject(WishlistService)
  readonly translation = inject(CustomTranslationService)

  private readonly platFormId = inject(PLATFORM_ID)
  numOfCartItems = computed( ()=>this.cartService.cartCounter())
  numOfWishList = computed( ()=>this.wishlistService.wishCounter())

  isLgeed = computed(()=> this.authService.isLgeed())
  ngOnInit(): void {
    
    if(isPlatformBrowser(this.platFormId)){
      if(localStorage.getItem('ecommToken')){
        this.authService.isLgeed.set(true)
        this.getLoggedUserData()
        this.getLoggedUserWishlist()
      }
      else{
        this.authService.isLgeed.set(false)
      }
    }
  }

  getLoggedUserData(): void {
    this.cartService.getLoggedUserData().subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.cartCounter.set(res.numOfCartItems)
      },
      error: (err) => console.log(err),
    });
  }

   getLoggedUserWishlist(): void {
    this.wishlistService.getUserLoggedWishlist().subscribe({
      next: (res) => {
        console.log(res);                      
      this.wishlistService.wishCounter.set(res.data.length);
      },
      error: (err) => console.log(err)
    })
  }
  logOut():void{

    this.spinner.show()

     setTimeout( ()=>{
       localStorage.removeItem('ecommToken');
      localStorage.removeItem('ecommUser');
      localStorage.removeItem('userId');
      this.router.navigate(['/login'])
      this.authService.isLgeed.set(false)
       
      
      this.spinner.hide()
     },1000)
  }
}
