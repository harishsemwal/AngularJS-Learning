import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildToParentDataPassParentComponent } from './child-to-parent-data-pass-parent-component';

describe('ChildToParentDataPassParentComponent', () => {
  let component: ChildToParentDataPassParentComponent;
  let fixture: ComponentFixture<ChildToParentDataPassParentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildToParentDataPassParentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildToParentDataPassParentComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
