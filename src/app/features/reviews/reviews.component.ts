import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { CartService } from '../../core/auth/services/cart/cart.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, DatePipe, TranslatePipe],
  selector: 'app-reviews',
  styleUrl: './reviews.component.css',
  templateUrl: './reviews.component.html',
})
export class ReviewsComponent implements OnInit {
  private readonly CartService = inject(CartService);
  private readonly activatedRoute = inject(ActivatedRoute);

  productId = signal<string>('');
  reviews = signal<any[]>([]);

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.productId.set(id);
        this.getProductReviews(id);
      }
    });
  }
  Math = Math;

  averageRating = computed(() => {
    const list = this.reviews();
    if (!list.length) return 0;
    const sum = list.reduce((acc, r) => acc + r.rating, 0);
    return +(sum / list.length).toFixed(1);
  });
  getProductReviews(productId: string): void {
    this.CartService.getReviewForProducts(productId).subscribe({
      next: (res) => {
        console.log(res);
        this.reviews.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
