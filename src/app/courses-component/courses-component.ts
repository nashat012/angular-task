import { Component } from '@angular/core';
import Course from '../../models/Course';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { PricePipe } from './price.pipe';
import { DisableAfterClickDirective } from '../directives/disable-after-click.directive';

@Component({
  selector: 'app-courses-component',
  standalone: true,
  imports: [FormsModule, NgClass, PricePipe, DisableAfterClickDirective],
  templateUrl: './courses-component.html',
  styleUrls: ['./courses-component.css'],
})
export class CoursesComponent {
  courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      instructor: 'John Doe',
      price: 90,
      seats: 5,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 1,
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Advanced TypeScript',
      instructor: 'Jane Smith',
      price: 150,
      seats: 6,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 2,
      category: 'Programming Languages',
    },
    {
      id: 3,
      title: 'Full-Stack Development with Node.js',
      instructor: 'Alice Johnson',
      price: 200,
      seats: 4,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 1,
      category: 'Web Development',
    },
    {
      id: 4,
      title: 'React for Beginners',
      instructor: 'Bob Brown',
      price: 90,
      seats: 35,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 2,
      category: 'Programming Languages',
    },
    {
      id: 5,
      title: 'Python Programming',
      instructor: 'Charlie Davis',
      price: 80,
      seats: 40,
      imageUrl: 'https://foundr.com/wp-content/uploads/2021/09/Best-online-course-platforms.png',
      categoryId: 3,
      category: 'Data Science',
    }
  ]




  categories = [
    { id: 1, name: 'Web Development' },
    { id: 2, name: 'Programming Languages' },
    { id: 3, name: 'Data Science' }
  ];

  selectedCategoryId: number | null = null;

  getFilteredCourses(): Course[] {
    if (this.selectedCategoryId === null) {
      return this.courses;
    }
    console.log('Filtering courses by category ID:', this.selectedCategoryId);
    return this.courses.filter(course => course.categoryId == this.selectedCategoryId);
  }

  enrollInCourse(course: Course): void {
    if (course.seats > 0) {
      course.seats--;
    } else {
      alert('Sorry, this course is full.');
    }
  }
}
