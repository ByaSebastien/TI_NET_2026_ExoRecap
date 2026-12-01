import { Component, inject, signal } from '@angular/core';
import { RegisterModel, registerSchema } from '../../models/user.model';
import { form, FormField, submit, validateStandardSchema } from '@angular/forms/signals';
import { FormSignalError } from '../../components/form-signal-error/form-signal-error';
import { UserService } from '../../services/user.service';
import { firstValueFrom } from 'rxjs';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormField, FormSignalError, FormsModule],
  styleUrl: './register.page.scss',
  templateUrl: './register.page.html',
})
export class RegisterPage {
  private readonly _userService = inject(UserService);

  readonly registerModel = signal<RegisterModel>({
    email: '',
    password: '',
  });

  readonly registerForm = form(this.registerModel, (path) => {
    validateStandardSchema(path, registerSchema);
  });

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.registerForm, async () => {
      try {
        await firstValueFrom(this._userService.register(this.registerModel()));

        return undefined;
      } catch {
        return [
          {
            kind: 'server',
            fieldTree: this.registerForm.email,
            message: 'Cet e-mail est déjà utilisé',
          },
        ];
      }
    }).then((m) => console.log(m));
  }
}
