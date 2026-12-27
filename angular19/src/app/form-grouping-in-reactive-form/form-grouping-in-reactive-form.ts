import { Component } from '@angular/core';
import { FormControl, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  selector: 'app-form-grouping-in-reactive-form',
  styleUrl: './form-grouping-in-reactive-form.scss',
  templateUrl: './form-grouping-in-reactive-form.html',
})
export class FormGroupingInReactiveForm {
  profileForm = new FormGroup({
    name: new FormControl(),
    password: new FormControl(),
    email: new FormControl(),
  })

  onSubmit(){
    console.log("On Submit Called");
  }

  setValue(){
    this.profileForm.setValue({
      name: 'Peter',
      password: 'semwal#234',
      email: 'semwal@gmail.com'
    })
  }
}
