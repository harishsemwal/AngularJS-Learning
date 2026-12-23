import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputFieldValue } from './input-field-value';

describe('InputFieldValue', () => {
  let component: InputFieldValue;
  let fixture: ComponentFixture<InputFieldValue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldValue],
    }).compileComponents();

    fixture = TestBed.createComponent(InputFieldValue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
