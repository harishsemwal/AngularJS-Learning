import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { DynamicRoutingHomePage } from './dynamic-routing-home-page/dynamic-routing-home-page';
import { BasicReactiveForms } from './basic-reactive-forms/basic-reactive-forms';
import { FormGroupingInReactiveForm } from './form-grouping-in-reactive-form/form-grouping-in-reactive-form';
import { ReactiveFormValidation } from './reactive-form-validation/reactive-form-validation';
import { TemplateDrivenForms } from './template-driven-forms/template-driven-forms';
import { TemplateDrivenFormValidation } from './template-driven-form-validation/template-driven-form-validation';
import { ParentComponent } from './parent-component/parent-component';

@Component({
  selector: 'app-root',
  imports: [ParentComponent],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {}
