import { HttpClient } from '@angular/common/http';
import { inject, OnInit, Service, signal } from '@angular/core';

import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class WishlistService implements OnInit {

    private readonly httpClient = inject(HttpClient)
    wishCounter = signal(0)
    wishIds = signal<string[]>([])

    ngOnInit(): void {
        this.getUserLoggedWishlist();
    }
loadWishCount(): void {
  this.getUserLoggedWishlist().subscribe({
    next: (res) => {
      const list = Array.isArray(res) ? res : res.data
      this.wishCounter.set(list.length)
    },
    error: () => this.wishCounter.set(0)
  })
}

    addProductToWishlist(productId:string):Observable<any>{
        return this.httpClient.post(`${environment.baseUrl}api/v1/wishlist`,{
            productId:productId
        })
    }

    removeProductFromWishlist(productId:string):Observable<any>{
        return this.httpClient.delete(`${environment.baseUrl}api/v1/wishlist/${productId}`)
    }

    getUserLoggedWishlist():Observable<any>{
        return this.httpClient.get(`${environment.baseUrl}api/v1/wishlist`)
    }
}

