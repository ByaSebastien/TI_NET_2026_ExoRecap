import { Component, inject, signal } from '@angular/core';
import { UserService } from '../../services/user.service';
import { LoginModel, loginSchema } from '../../models/user.model';
import { form, FormField, submit, validateStandardSchema } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { FormSignalError } from '../../components/form-signal-error/form-signal-error';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [FormSignalError, FormsModule, FormField, RouterLink],
  selector: 'app-login.page',
  styleUrl: './login.page.scss',
  templateUrl: './login.page.html',
})
export class LoginPage {
  private readonly _userService = inject(UserService);
  private readonly _router = inject(Router);

  readonly loginModel = signal<LoginModel>({
    email: '',
    password: '',
  });

  readonly loginForm = form(this.loginModel, (path) => {
    validateStandardSchema(path, loginSchema);
  });

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.loginForm, async () => {
      try {
        await firstValueFrom(this._userService.login(this.loginModel()));
        this._router.navigate(['/']);
        return undefined;
      } catch {
        console.log('Error');
      }
    }).then((m) => console.log(m));
  }
}
