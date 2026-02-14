import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Course } from '../course';

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.html',
  styleUrl: './course-card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CourseCard {
  public course = input.required<Course>();
}
