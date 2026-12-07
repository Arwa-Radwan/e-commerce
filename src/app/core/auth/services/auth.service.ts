import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class AuthService {
    private readonly httpClient = inject(HttpClient)
isLgeed = signal(false)
    signIn(data:any): Observable<any>{
        return this.httpClient.post(`${environment.baseUrl}api/v1/auth/signin`,data)
    }


signUp(data: object): Observable<any> {
  return this.httpClient.post(`${environment.baseUrl}api/v1/auth/signup`, data);
}

    forgotPassword(data:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}api/v1/auth/forgotPasswords`, data)
}

verifyResetCode(data:any):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}api/v1/auth/verifyResetCode`, data)
}

resetPassword(data:any):Observable<any>{
    return this.httpClient.put(`${environment.baseUrl}api/v1/auth/resetPassword`, data)
}
}
