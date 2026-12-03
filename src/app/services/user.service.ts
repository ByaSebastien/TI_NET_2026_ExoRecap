import { inject, Service, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginModel, RegisterModel, UserTokenDto } from '../models/user.model';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs';
import { Router } from '@angular/router';

@Service()
export class UserService {
  private readonly _http = inject(HttpClient);
  private readonly _router = inject(Router);

  currentUser: WritableSignal<UserTokenDto | undefined>;

  constructor() {
    let json = localStorage.getItem('currentUser');
    this.currentUser = signal(json ? JSON.parse(json) : undefined);
  }


  register(registerForm: RegisterModel) {
    return this._http.post(`${environment.API_URL}/register`, registerForm);
  }

  login(loginForm: LoginModel) {
    return this._http.post<UserTokenDto>(`${environment.API_URL}/login`, loginForm).pipe(
      tap(data => {
        this.currentUser.set(data);
        localStorage.setItem("currentUser", JSON.stringify(data));
      })
    );
  }

  logout() {
    this.currentUser.set(undefined);
    localStorage.removeItem("currentUser");
    this._router.navigate(['/login']);
  }
}
