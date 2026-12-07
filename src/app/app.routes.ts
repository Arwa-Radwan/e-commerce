import { RenderMode } from '@angular/ssr';
import { Routes } from '@angular/router';
import { AllordersComponent } from './features/allorders/allorders.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { HomeComponent } from './features/home/home.component';
import { AboutUsComponent } from './features/about-us/about-us.component';
import { ShopComponent } from './features/shop/shop.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { ProductDetailsComponent } from './features/product-details/product-details.component';
import { BrandsComponent } from './features/brands/brands.component';
import { SpecificBrandComponent } from './features/specific-brand/specific-brand.component';
import { CartComponent } from './features/cart/cart.component';
import { WishlistComponent } from './features/wishlist/wishlist.component';
import { CheckoutComponent } from './features/checkout/checkout.component';
import { ReviewsComponent } from './features/reviews/reviews.component';
import { authGuard } from './core/auth/guard/auth-guard';
import { ForgotPassComponent } from './features/forgot-pass/forgot-pass.component';
import { SubCategoryComponent } from './features/sub-category/sub-category.component';
import { NotfoundComponent } from './features/notfound/notfound.component';

export const routes: Routes = [
    // {path:'allorders' , component:AllordersComponent},
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {path:'login' , component:LoginComponent},
    {path:'register' , component:RegisterComponent},
    {path:'home' , component:HomeComponent},
    {path:'aboutUs' , component:AboutUsComponent},
    {path:'shop' , component:ShopComponent},
    {path:'categories' , component:CategoriesComponent},
    {path:'subCategories/:id' , component:SubCategoryComponent},
    {path:'product-details/:id' , component:ProductDetailsComponent},
    {path:'specific-brand/:id' , component:SpecificBrandComponent},
    {path:'brands' , component:BrandsComponent},
    {path:'cart' ,canActivate:[authGuard], component:CartComponent},
    {path:'wishlist' ,canActivate:[authGuard], component:WishlistComponent},
    {path:'checkout/:id' ,canActivate:[authGuard], component:CheckoutComponent},
    {path:'allorders' ,canActivate:[authGuard], component:AllordersComponent},
    {path:'reviews/:id' , component:ReviewsComponent},
    {path:'forgot-pass' , component:ForgotPassComponent},
    { path: '**', component: NotfoundComponent },

];
