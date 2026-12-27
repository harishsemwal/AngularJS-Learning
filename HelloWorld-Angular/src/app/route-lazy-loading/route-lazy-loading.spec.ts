import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouteLazyLoading } from './route-lazy-loading';

describe('RouteLazyLoading', () => {
  let component: RouteLazyLoading;
  let fixture: ComponentFixture<RouteLazyLoading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouteLazyLoading],
    }).compileComponents();

    fixture = TestBed.createComponent(RouteLazyLoading);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
