import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildToParentDataPassChildComponent } from './child-to-parent-data-pass-child-component';

describe('ChildToParentDataPassChildComponent', () => {
  let component: ChildToParentDataPassChildComponent;
  let fixture: ComponentFixture<ChildToParentDataPassChildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildToParentDataPassChildComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildToParentDataPassChildComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
