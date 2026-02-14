import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Course, CourseService } from '../course';
import { CourseCard } from '../course-card/course-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, CourseCard],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Courses {
  private courseService = inject(CourseService);
  public courses = signal<Course[]>([]);

  constructor() {
    this.courses.set(this.courseService.getCourses());
  }
}
