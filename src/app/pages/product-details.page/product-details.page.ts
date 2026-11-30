import {
  Component,
  inject,
  input,
  OnInit,
  signal,
  WritableSignal,
} from '@angular/core';
import { ProductService } from '../../services/product.service';
import { ProductDto } from '../../models/product.model';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  styleUrl: './product-details.page.scss',
  templateUrl: './product-details.page.html',
})
export class ProductDetailsPage implements OnInit {
  private readonly _productService = inject(ProductService);

  id = input.required<number>();

  product: WritableSignal<ProductDto | undefined> = signal(undefined);

  ngOnInit(): void {
    this._productService.findById(this.id()).subscribe((data) => {
      this.product.set(data);
    });
  }
}
