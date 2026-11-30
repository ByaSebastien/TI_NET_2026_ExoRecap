import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ContactForm } from '../models/contact.model';
import { environment } from '../../environments/environment';

@Service()
export class ContactService {

  private readonly _http = inject(HttpClient);

  postContact(form: ContactForm) {
    return this._http.post<void>(`${environment.API_URL}/contact`, form);
  }
}
