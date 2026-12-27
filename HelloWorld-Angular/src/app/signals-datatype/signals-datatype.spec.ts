import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalsDatatype } from './signals-datatype';

describe('SignalsDatatype', () => {
  let component: SignalsDatatype;
  let fixture: ComponentFixture<SignalsDatatype>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalsDatatype],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalsDatatype);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
