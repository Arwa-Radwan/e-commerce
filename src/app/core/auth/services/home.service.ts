import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class HomeService {
    private readonly httpClient = inject(HttpClient)

  getAllProducts(pageNumber: number = 1): Observable<any> {
  return this.httpClient.get(`${environment.baseUrl}api/v1/products?page=${pageNumber}`);
}

      getSpecificProducts(productId:string):Observable<any>{
        return this.httpClient.get(`${environment.baseUrl}api/v1/products/${productId}`)
    }
}
