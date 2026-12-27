import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToDoListProject } from './to-do-list-project';

describe('ToDoListProject', () => {
  let component: ToDoListProject;
  let fixture: ComponentFixture<ToDoListProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToDoListProject],
    }).compileComponents();

    fixture = TestBed.createComponent(ToDoListProject);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
