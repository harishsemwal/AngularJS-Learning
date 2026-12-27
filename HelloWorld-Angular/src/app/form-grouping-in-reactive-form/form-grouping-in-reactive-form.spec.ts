import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormGroupingInReactiveForm } from './form-grouping-in-reactive-form';

describe('FormGroupingInReactiveForm', () => {
  let component: FormGroupingInReactiveForm;
  let fixture: ComponentFixture<FormGroupingInReactiveForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormGroupingInReactiveForm],
    }).compileComponents();

    fixture = TestBed.createComponent(FormGroupingInReactiveForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
