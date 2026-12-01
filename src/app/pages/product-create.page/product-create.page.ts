import { Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductForm } from '../../models/product.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  styleUrl: './product-create.page.scss',
  templateUrl: './product-create.page.html',
})
export class ProductCreatePage {
  private readonly _productService = inject(ProductService);
  private readonly _router = inject(Router);
  private readonly _fb = inject(FormBuilder);

  productForm = this._fb.group({
    name: [null, [Validators.required, Validators.maxLength(100)]],
    price: [null, [Validators.required, Validators.min(0)]],
    description: [null, [Validators.required, Validators.maxLength(1000)]],
    imageUrl: [null, [Validators.required]],
  });

  submit() {

    console.log("in");

    if (this.productForm.invalid) {
      return;
    }

    this._productService.create(this.productForm.value as any).subscribe({
      next: (data) => {
        this._router.navigate(['/']);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
}
