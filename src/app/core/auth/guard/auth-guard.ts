import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  let router = inject(Router)

  if(localStorage.getItem('ecommToken')){
    return true
  }
  else{
    return router.navigate(['/login'])
  }
  return true;
};
