import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ProductIndexDto } from '../models/product.model';

export const productIndexResolver: ResolveFn<ProductIndexDto[]> = (route, state) => {
  const productService = inject(ProductService);
  return productService.findAll();
};
