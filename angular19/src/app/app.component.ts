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
import { ChildToParentDataPassParentComponent } from './child-to-parent-data-pass-parent-component/child-to-parent-data-pass-parent-component';
import { PipeInAngular } from './pipe-in-angular/pipe-in-angular';
import { ComponentLifeCycle } from './component-life-cycle/component-life-cycle';
import { ReuseServicesInAngular } from './reuse-services-in-angular/reuse-services-in-angular';
import { ApiInAngular } from './api-in-angular/api-in-angular';
import { RouteLazyLoading } from './route-lazy-loading/route-lazy-loading';

@Component({
  selector: 'app-root',
  imports: [RouteLazyLoading],
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class AppComponent {}
