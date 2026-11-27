import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductForm } from '../../models/product.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  styleUrl: './product-create.page.scss',
  templateUrl: './product-create.page.html',
})
export class ProductCreatePage {
  private readonly _productService = inject(ProductService);
  private readonly _router = inject(Router);

  form: ProductForm = {
    name: '',
    price: 0,
  };

  submit() {
    this._productService.create(this.form).subscribe((data) => {
      this._router.navigate([`/product/${data.id}`]);
    });
  }
}
