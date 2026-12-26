import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicRoutingHomePage } from './dynamic-routing-home-page';

describe('DynamicRoutingHomePage', () => {
  let component: DynamicRoutingHomePage;
  let fixture: ComponentFixture<DynamicRoutingHomePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicRoutingHomePage],
    }).compileComponents();

    fixture = TestBed.createComponent(DynamicRoutingHomePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
