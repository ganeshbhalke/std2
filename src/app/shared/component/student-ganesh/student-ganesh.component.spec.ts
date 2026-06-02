import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentGaneshComponent } from './student-ganesh.component';

describe('StudentGaneshComponent', () => {
  let component: StudentGaneshComponent;
  let fixture: ComponentFixture<StudentGaneshComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StudentGaneshComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StudentGaneshComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
