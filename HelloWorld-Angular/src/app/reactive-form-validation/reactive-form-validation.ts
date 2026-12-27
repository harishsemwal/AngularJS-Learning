
import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-reactive-form-validation',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './reactive-form-validation.html',
  styleUrl: './reactive-form-validation.scss',
})
export class ReactiveFormValidation {

  profileForm = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(50)
    ])
  });

  onSubmit() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    console.log('Form Submitted Successfully');
    console.log(this.profileForm.value);
  }

  get name() {
    return this.profileForm.get('name');
  }

  get password() {
    return this.profileForm.get('password');
  }

  get email() {
    return this.profileForm.get('email');
  }
}
