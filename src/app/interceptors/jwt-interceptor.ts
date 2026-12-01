import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { UserService } from '../services/user.service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

  const userService = inject(UserService);

  if(userService.currentUser()) {

    let clone = req.clone({
      setHeaders: {
        'Authorization': `Bearer ${userService.currentUser()?.accessToken}`
      }
    });
    return next(clone);
  }

  return next(req);
};
