import { Component, input } from '@angular/core';

interface FieldErrorsSource {
  touched(): boolean;
  errors(): ReadonlyArray<{ kind: string; message?: string }>;
}

@Component({
  imports: [],
  selector: 'app-form-signal-error',
  styleUrl: './form-signal-error.scss',
  templateUrl: './form-signal-error.html',
})
export class FormSignalError {
  readonly field = input.required<FieldErrorsSource>();
}
