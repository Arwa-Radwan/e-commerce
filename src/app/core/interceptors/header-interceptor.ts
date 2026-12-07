import { inject, PLATFORM_ID } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {
  const platformId = inject(PLATFORM_ID)

if(!req.url.includes('products') && !req.url.includes('categories')){
    if (isPlatformBrowser(platformId)) {
  if(localStorage.getItem('ecommToken')){

    req = req.clone({
      setHeaders:{
        'token': `${localStorage.getItem('ecommToken')}`
      }
    })
  }
  }
}

  return next(req);
};