import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class CategoreisService {
    private readonly httpClient = inject(HttpClient)

    getAllCategories():Observable<any>{
        return this.httpClient.get(`${environment.baseUrl}api/v1/categories`)
    }

      getSpecificCategory(categoryId: string):Observable<any>{
        return this.httpClient.get(`${environment.baseUrl}api/v1/categories/${categoryId}`)
    }

    getSubcategoriesOfCategory(categoryId: string): Observable<any> {
  return this.httpClient.get(`${environment.baseUrl}api/v1/categories/${categoryId}/subcategories`);
}

getAllSubcategories(): Observable<any> {
  return this.httpClient.get(`${environment.baseUrl}api/v1/subcategories`);
}

getSpecificSubcategory(categoryId: string): Observable<any> {
  return this.httpClient.get(`${environment.baseUrl}api/v1/subcategories/${categoryId}`);
}
}
