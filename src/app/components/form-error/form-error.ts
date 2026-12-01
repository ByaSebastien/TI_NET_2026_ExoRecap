import { Component, computed, effect, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { map, startWith, switchMap } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-form-error',
  styleUrl: './form-error.scss',
  templateUrl: './form-error.html',
})
export class FormError {
  control = input.required<AbstractControl>();

  protected readonly state = toSignal(
    toObservable(this.control).pipe(
      switchMap((control) =>
        control.events.pipe(
          startWith({
            errors: null,
            touched: false,
          }),
          map(() => ({
            errors: control.errors,
            touched: control.touched,
          })),
        ),
      ),
    ),
    { initialValue: { errors: null, touched: false } },
  );
}
