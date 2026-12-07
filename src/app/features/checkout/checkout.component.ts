import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ICart } from '../../core/models/icart.interface';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  imports: [ReactiveFormsModule, RouterLink, TranslatePipe],
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly translate = inject(TranslateService);
  private readonly router = inject(Router);

  cartId = signal('');
  cartData: WritableSignal<ICart> = signal({ products: [], totalCartPrice: 0 } as unknown as ICart);
  paymentMethod = signal<'cash' | 'card'>('cash');
  
  shippingPrice = computed(() => {
    const subtotal = this.cartData().totalCartPrice;
    return subtotal === 0 || subtotal >= 500 ? 0 : 50;
  });
  total = computed(() => this.cartData().totalCartPrice + this.shippingPrice());

  checkoutForm: FormGroup = this.fb.group({
    city: ['', [Validators.required, Validators.minLength(2)]],
    details: ['', [Validators.required, Validators.minLength(5)]],
    phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
  });

  ngOnInit(): void {
    this.getCart();
  }

  getCart(): void {
    this.cartService.getLoggedUserData().subscribe({
      next: (res) => {
        this.cartData.set({
          ...res.data,
          products: res.data?.products ?? [],
          totalCartPrice: res.data?.totalCartPrice ?? 0,
        });
        this.cartId.set(res.data?._id ?? '');
      },
      error: (err) => console.log(err),
    });
  }

  placeOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    if (this.paymentMethod() === 'card') {
      this.submitVisa();
    } else {
      this.submitCash();
    }
  }

  private getPayload() {
    const { details, city, phone } = this.checkoutForm.value;
    return { shippingAddress: { details, city, phone } };
  }

  submitVisa(): void {
    this.cartService.createVisaOrder(this.cartId(), this.getPayload()).subscribe({
      next: (res) => {
        console.log(res);
        if (res.session?.url) {
          window.location.href = res.session.url;
        }
      },
      error: (err) => {
        console.log(err);
        this.toastrService.error(err.error?.message || this.translate.instant('COMMON.GENERIC_ERROR'));
      },
    });
  }

  submitCash(): void {
    this.cartService.createCashOrder(this.cartId(), this.getPayload()).subscribe({
      next: (res) => {
        console.log(res);
        this.toastrService.success(this.translate.instant('CHECKOUT.ORDER_PLACED'));
        // this.cartService.toastrService.set(0);
        this.cartService.loadCartCount()
        this.router.navigate(['/allorders']);
      },
      error: (err) => {
        console.log(err);
        this.toastrService.error(err.error?.message || this.translate.instant('COMMON.GENERIC_ERROR'));
      },
    });
  }
}
