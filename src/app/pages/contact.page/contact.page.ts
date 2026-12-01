import { Component, inject } from '@angular/core';
import { ContactService } from '../../services/contact.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MeetingType } from '../../models/contact.model';
import { KeyValuePipe } from '@angular/common';
import { CustomValidators } from '../../validators/custom-validators';
import { FormError } from '../../components/form-error/form-error';

@Component({
  imports: [ReactiveFormsModule, KeyValuePipe, FormError],
  styleUrl: './contact.page.scss',
  templateUrl: './contact.page.html',
})
export class ContactPage {
  private readonly _contactService = inject(ContactService);
  private readonly _fb = inject(FormBuilder);
  private readonly _router = inject(Router);

  protected readonly MeetingType = MeetingType;

  availabilities = this._fb.array([
    this._fb.control(null, [
      Validators.required,
      CustomValidators.afterOneWeek,
    ]),
  ]);

  contactForm = this._fb.group({
    firstname: [null, [Validators.required, Validators.maxLength(50)]],
    lastname: [null, [Validators.required, Validators.maxLength(50)]],
    email: [null, [Validators.required, Validators.email]],
    meetingType: [null, [Validators.required]],
    description: [null, [Validators.required]],
    availabilities: this.availabilities,
    atHome: [false, [Validators.required]],
  });

  addressForm = this._fb.group({
    street: [null, [Validators.required]],
    city: [null, [Validators.required]],
    zipCode: [null, [Validators.required]],
  });

  globalForm = this._fb.group({
    contact: this.contactForm,
    address: this.addressForm,
  });

  constructor() {
    this.addressForm.disable();

    this.contactForm.controls.atHome.valueChanges.subscribe((atHome) =>
      atHome ? this.addressForm.enable() : this.addressForm.disable(),
    );
  }

  addAvailability(): void {
    if (this.availabilities.length >= 5) {
      return;
    }

    this.availabilities.push(
      this._fb.control(null, [
        Validators.required,
        CustomValidators.afterOneWeek,
      ]),
    );
  }

  removeAvailability(index: number): void {
    if (this.availabilities.length <= 1) {
      return;
    }

    this.availabilities.removeAt(index);
  }

  submit() {

    this.globalForm.markAllAsTouched();

    if (this.globalForm.invalid) {
      return;
    }

    this._contactService.postContact(this.globalForm.value as any).subscribe({
      next: () => {
        this._router.navigate(['/']);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
