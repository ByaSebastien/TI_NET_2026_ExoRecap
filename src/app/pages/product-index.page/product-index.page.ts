import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ProductIndexDto } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { MoneyPipe } from '../../pipes/money-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [MoneyPipe, RouterLink],
  styleUrl: './product-index.page.scss',
  templateUrl: './product-index.page.html',
})
export class ProductIndexPage {
  private readonly _productService = inject(ProductService);

  products: WritableSignal<ProductIndexDto[]> = signal([]);

  constructor() {
    this._productService.findAll().subscribe((data) => {
      this.products.set(data);
    });
  }
}
