import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BasicReactiveForms } from './basic-reactive-forms';

describe('BasicReactiveForms', () => {
  let component: BasicReactiveForms;
  let fixture: ComponentFixture<BasicReactiveForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicReactiveForms],
    }).compileComponents();

    fixture = TestBed.createComponent(BasicReactiveForms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
