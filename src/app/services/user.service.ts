import { inject, Service, signal, WritableSignal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RegisterModel } from '../models/user.model';
import { environment } from '../../environments/environment';

@Service()
export class UserService {
  private readonly _http = inject(HttpClient);

  currentUser: WritableSignal<Object | undefined> = signal<Object | undefined>(undefined);

  register(registerForm: RegisterModel) {
    return this._http.post(`${environment.API_URL}/register`, registerForm);
  }
}
