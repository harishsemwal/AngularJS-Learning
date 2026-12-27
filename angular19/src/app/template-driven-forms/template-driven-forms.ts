import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-template-driven-forms',
  styleUrl: './template-driven-forms.scss',
  templateUrl: './template-driven-forms.html',
})
export class TemplateDrivenForms {

  UserDetials: any;
  addDetails(val: NgForm){
    console.log(val);
    this.UserDetials=val;
  }
}
