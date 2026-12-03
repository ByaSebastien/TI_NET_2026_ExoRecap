import {
  Component,
  inject,
  input,
} from '@angular/core';
import { ProductIndexDto } from '../../models/product.model';
import { MoneyPipe } from '../../pipes/money-pipe';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  imports: [MoneyPipe, RouterLink],
  styleUrl: './product-index.page.scss',
  templateUrl: './product-index.page.html',
})
export class ProductIndexPage {
  private readonly _userService = inject(UserService);

  products = input.required<ProductIndexDto[]>();
  currentUser = this._userService.currentUser;
}
