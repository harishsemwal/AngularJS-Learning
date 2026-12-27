import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileRouting } from './profile-routing';

describe('ProfileRouting', () => {
  let component: ProfileRouting;
  let fixture: ComponentFixture<ProfileRouting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileRouting],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileRouting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
