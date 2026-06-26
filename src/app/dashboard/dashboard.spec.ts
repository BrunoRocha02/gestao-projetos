import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with empty projects or loaded state', () => {
    expect(component.projects).toBeDefined();
  });

  it('should add a project', () => {
    const initialLength = component.projects.length;

    const fakeName = { value: 'Test Project' } as HTMLInputElement;
    const fakeDesc = { value: 'Test Description' } as HTMLInputElement;

    component.addProject(fakeName, fakeDesc);

    expect(component.projects.length).toBe(initialLength + 1);
  });
});
