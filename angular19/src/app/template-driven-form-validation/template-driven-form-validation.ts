import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule, NgIf],
  selector: 'app-template-driven-form-validation',
  styleUrl: './template-driven-form-validation.scss',
  templateUrl: './template-driven-form-validation.html',
})
export class TemplateDrivenFormValidation {
  UserDetials: any;
  addDetails(val: NgForm){
    console.log(val);
    this.UserDetials=val;
  }
}
