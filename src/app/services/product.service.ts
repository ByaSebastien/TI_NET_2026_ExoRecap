import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductDto, ProductForm } from '../models/product.model';
import { environment } from '../../environments/environment';

@Service()
export class ProductService {

  private readonly _http = inject(HttpClient);

  findAll() {
    return this._http.get<ProductDto[]>(`${environment.API_URL}/product`);
  }

  findById(id: number) {
    return this._http.get<ProductDto>(`${environment.API_URL}/product/${id}`);
  }

  create(form: ProductForm) {
    return this._http.post<ProductDto>(`${environment.API_URL}/product`, form);
  }

  update(id: number, form: ProductForm) {
    return this._http.put<ProductDto>(`${environment.API_URL}/product/${id}`, form);
  }

  delete(id: number) {
    return this._http.delete<void>(`${environment.API_URL}/product/${id}`);
  }

}
