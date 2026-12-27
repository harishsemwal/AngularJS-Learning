import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-basic-reactive-forms',
  styleUrl: './basic-reactive-forms.scss',
  templateUrl: './basic-reactive-forms.html',
})
export class BasicReactiveForms {
  name = new FormControl('harish');
  password = new FormControl('harish@123');

  displayValue(){
   console.log((this.name.value, this.password.value));
  }

  setValues(){
    this.name.setValue('peter');
    this.password.setValue('peter#124');
  }
}
