import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReuseServicesInAngular } from './reuse-services-in-angular';

describe('ReuseServicesInAngular', () => {
  let component: ReuseServicesInAngular;
  let fixture: ComponentFixture<ReuseServicesInAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReuseServicesInAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(ReuseServicesInAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
