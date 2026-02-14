import { Injectable } from '@angular/core';

export interface Course {
  title: string;
  description: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  getCourses(): Course[] {
    return [
      {
        title: 'Web Development Bootcamp',
        description: 'An intensive course covering HTML, CSS, JavaScript, and modern front-end frameworks.',
        imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
      },
      {
        title: 'Data Science with Python',
        description: 'Learn to analyze data, create beautiful visualizations, and use machine learning libraries.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
      },
      {
        title: 'UX/UI Design Fundamentals',
        description: 'Master the principles of user-centered design and create intuitive, beautiful interfaces.',
        imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80'
      }
    ];
  }
}
