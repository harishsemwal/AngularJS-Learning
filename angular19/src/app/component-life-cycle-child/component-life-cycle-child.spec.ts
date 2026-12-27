import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentLifeCycleChild } from './component-life-cycle-child';

describe('ComponentLifeCycleChild', () => {
  let component: ComponentLifeCycleChild;
  let fixture: ComponentFixture<ComponentLifeCycleChild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentLifeCycleChild],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentLifeCycleChild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
