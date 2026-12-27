import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApiFormInAngular } from './api-form-in-angular';

describe('ApiFormInAngular', () => {
  let component: ApiFormInAngular;
  let fixture: ComponentFixture<ApiFormInAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiFormInAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(ApiFormInAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
