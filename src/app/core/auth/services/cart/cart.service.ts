import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';


@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient)
  cartCounter = signal(0);
  wishCounter = signal(0);

  addProductToCart(productId: string): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}api/v2/cart`, { productId })
  }

  getLoggedUserData(): Observable<any> {
    return this.httpClient.get(`${environment.baseUrl}api/v2/cart`)
  }

  updateCartQuantity(productId: string, count: number): Observable<any> {
    return this.httpClient.put(`${environment.baseUrl}api/v2/cart/${productId}`, { count })
  }

  removeProductFromCart(productId: string): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}api/v2/cart/${productId}`)
  }

  clearUserCart(): Observable<any> {
    return this.httpClient.delete(`${environment.baseUrl}api/v2/cart`)
  }


   createVisaOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(
      `${environment.baseUrl}api/v1/orders/checkout-session/${cartId}?url=${environment.url}`,
      data,
    );
  }


  createCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(`${environment.baseUrl}api/v1/orders/${cartId}`, data);
  }

  getUserOrders(userId: string): Observable<any> {
        return this.httpClient.get(`${environment.baseUrl}api/v1/orders/user/${userId}`)
    }

    getReviewForProducts(productId:string): Observable<any>{
      return this.httpClient.get(`${environment.baseUrl}api/v1/products/${productId}/reviews`)
    }
    loadCartCount(): void {
  this.getLoggedUserData().subscribe({
    next: (res) => this.cartCounter.set(res.data?.products?.length ?? 0),
    error: () => this.cartCounter.set(0),
  })
}
}
