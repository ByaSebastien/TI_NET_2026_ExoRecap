import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  ProductDto,
  ProductForm,
  ProductIndexDto,
} from '../models/product.model';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';

@Service()
export class ProductService {
  private readonly _http = inject(HttpClient);

  findAll() {
    return this._http
      .get<ProductIndexDto[]>(`${environment.API_URL}/product`)
      .pipe(
        map((products) =>
          products.map((p) => ({
            id: p.id,
            name: p.name,
            price: p.price,
            imageUrl: p.imageUrl,
          })),
        ),
      );
  }

  findById(id: number) {
    return this._http.get<ProductDto>(`${environment.API_URL}/product/${id}`);
  }

  findByName(name: string) {
    return this._http.get<ProductDto[]>(
      `${environment.API_URL}/product?name=${name}`,
    );
  }

  create(form: ProductForm) {
    return this._http.post<ProductDto>(`${environment.API_URL}/product`, form);
  }

  update(id: number, form: ProductForm) {
    return this._http.put<ProductDto>(
      `${environment.API_URL}/product/${id}`,
      form,
    );
  }

  delete(id: number) {
    return this._http.delete<void>(`${environment.API_URL}/product/${id}`);
  }
}
